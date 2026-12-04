# Orbit CLI 2.4.0

Exemplo sobre a versão 2.4.0 de uma ferramenta fictícia de sincronização.
O tema Changelog organiza a apresentação em slides com notas de fala.

Na raiz do repositório, execute:

```bash
slidesfy serve examples/changelog
```

Abra `/painel` no endereço exibido no terminal para acompanhar as notas de fala.
O exemplo começa em 16:9. Para mudar para 6:5, use o seletor ao lado de
**Exportar**. Para conferir o encaixe em 6:5 sem gravar a escolha, rode
`slidesfy doctor examples/changelog --fit --ratio 6:5`.

## Notas da versão

O Orbit CLI é fictício. Na simulação, a versão 2.4.0 acrescenta a consulta offline e a prévia de sincronização. O terminal mostra o total de arquivos enviados por pasta. A prévia exibe nomes de arquivos com espaços.

- Mova a seção `[profiles.dev]` de `config.toml` para a seção `[dev]` de `profiles.toml`.
- Atualize o script de sincronização de `orbit sync --force` para `orbit sync --overwrite`.
- Confira o perfil e a opção de sobrescrita com a prévia em uma pasta de teste.
