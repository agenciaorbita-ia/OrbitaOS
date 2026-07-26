// ÓrbitaOS — guarda de deleção (PreToolUse hook)
// Detecta comandos destrutivos de remoção de arquivos e força o prompt de
// aprovação manual (permissionDecision: "ask"), mesmo em modos permissivos.
// Complementa a skill /limpeza: descarte passa pela lixeira/, nunca direto.

let data = '';
process.stdin.on('data', (c) => (data += c));
process.stdin.on('end', () => {
  let cmd = '';
  try {
    cmd = (JSON.parse(data).tool_input || {}).command || '';
  } catch {
    // payload ilegível → fail-safe: sem saber o comando, exige aprovação
    return pedirAprovacao('payload do hook ilegível — aprovação manual por segurança');
  }
  const c = String(cmd).toLowerCase();

  // Exceção: scratchpad temporário do Claude (fora do workspace) — limpeza livre
  if (/temp[\\/]+claude/.test(c)) return;

  // Início de comando: começo da string ou separador de shell
  const sep = String.raw`(^|[;&|(\s])`;
  const destrutivo =
    new RegExp(sep + String.raw`rm\s`).test(c) || // rm em qualquer forma (inclui rm -rf)
    new RegExp(sep + String.raw`rmdir(\s|$)`).test(c) ||
    new RegExp(sep + String.raw`rd\s+/s`).test(c) ||
    new RegExp(sep + String.raw`del\s`).test(c) || // del do cmd / alias PowerShell
    /remove-item/.test(c) ||
    /clear-content/.test(c) ||
    new RegExp(sep + String.raw`unlink\s`).test(c) ||
    new RegExp(sep + String.raw`shred\s`).test(c) ||
    /git\s+clean\b/.test(c) ||
    /git\s+rm\b/.test(c);

  if (destrutivo) {
    pedirAprovacao(
      'comando de deleção detectado. Remoção de arquivo exige aprovação manual — descarte passa pela lixeira/ (regras da skill /limpeza)',
    );
  }
});

function pedirAprovacao(motivo) {
  console.log(
    JSON.stringify({
      hookSpecificOutput: {
        hookEventName: 'PreToolUse',
        permissionDecision: 'ask',
        permissionDecisionReason: `ÓrbitaOS: ${motivo}.`,
      },
    }),
  );
}
