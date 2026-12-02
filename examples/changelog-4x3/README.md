# Orbit CLI 2.4.0

Vídeo de exemplo em 4:3 sobre a versão 2.4.0 de uma ferramenta fictícia de sincronização. O tema Changelog 4:3 organiza a apresentação em 10 slides com notas de fala.

Na raiz do repositório, execute:

```bash
slidesfy serve examples/changelog-4x3
```

Abra `/painel` no endereço exibido no terminal para acompanhar as notas de fala.

## Notas da versão

O Orbit CLI é fictício. Na simulação, a versão 2.4.0 acrescenta a consulta offline e a prévia de sincronização. O terminal mostra o total de arquivos enviados por pasta. A prévia exibe nomes de arquivos com espaços.

- Mova a seção `[profiles.dev]` de `config.toml` para a seção `[dev]` de `profiles.toml`.
- Atualize o script de sincronização de `orbit sync --force` para `orbit sync --overwrite`.
- Confira o perfil e a opção de sobrescrita com a prévia em uma pasta de teste.
