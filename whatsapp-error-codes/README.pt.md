# Códigos de erro do WhatsApp — referência em linguagem simples

Também em: [English](README.md) · [Español](README.es.md)

Todos os códigos de erro que a Meta documenta para a plataforma WhatsApp Business (Cloud API, Embedded Signup, saúde do número), mais os que observamos ao enviar e ao cadastrar números, explicados em português, inglês, espanhol e italiano: o que significam, o que fazer, se vale tentar de novo e quem precisa agir. Mantido pela WAIA Connect, Tech Provider da Meta.

**→ https://waiaconnect.com/pt/erros/**

## O que tem aqui

- [`whatsapp-error-codes.json`](whatsapp-error-codes.json) — o dataset (uma entrada por código, os quatro idiomas)
- [`whatsapp-error-codes.csv`](whatsapp-error-codes.csv) — o mesmo, uma linha por código
- [`explain.js`](explain.js) — `explainMetaError(code, lang)` para Node / TypeScript, sem dependências (+ `explain.d.ts`, `explain.test.js`)
- [`explain.py`](explain.py) — `explain_meta_error(code, lang)` para Python, sem dependências (+ `test_explain.py`)
- [`examples/message-status-failed.js`](examples/message-status-failed.js) — tratar um webhook `message.status` com falha: mostrar a explicação e decidir se tenta de novo
- [`n8n/explain-meta-error.json`](n8n/explain-meta-error.json) — fluxo do n8n: um nó Code que traduz o código na explicação (sem credenciais)
- [`TROUBLESHOOTING.md`](TROUBLESHOOTING.md) — checklist para conectar um número com Coexistence e os códigos mais comuns do cadastro (em inglês)

## 25 códigos comuns

Os primeiros 18 são os que mais vemos nos envios do WAIA Connect (90 dias até 2026-12-01), em ordem; o resto, códigos de envio e de modelos que aparecem com frequência. Lista completa (257 códigos): https://waiaconnect.com/pt/erros/

| Código | O que significa | O que fazer | Tentar de novo? |
|---|---|---|---|
| [131052](https://waiaconnect.com/pt/erros/131052) | A Meta não baixou o arquivo | O link precisa ser https, público e apontar direto para o arquivo (não uma página do Drive ou Dropbox), sem expirar e dentro do tamanho que a Meta aceita. | sim (após 300 s) |
| [131026](https://waiaconnect.com/pt/erros/131026) | Mensagem que não pôde ser entregue | Causas típicas: o número não tem WhatsApp, está escrito errado ou sem código do país, a pessoa bloqueou o número, usa uma versão antiga do WhatsApp ou não aceitou os termos. | não |
| [131047](https://waiaconnect.com/pt/erros/131047) | Fora da janela de 24 horas | Usar um modelo aprovado para retomar a conversa; o texto livre volta a valer quando a pessoa responde. | não |
| [130403](https://waiaconnect.com/pt/erros/130403) | A empresa bloqueou essa pessoa | Desbloquear o contato no app WhatsApp Business (ou no WhatsApp Manager) para voltar a escrever. | não |
| [131042](https://waiaconnect.com/pt/erros/131042) | Problema no meio de pagamento | Conferir o cartão nas configurações de pagamento da Meta do portfólio (padrão, do mesmo portfólio). | não |
| [131049](https://waiaconnect.com/pt/erros/131049) | Marketing limitado a esse contato | Tentar de novo depois de 24 h; insistir antes baixa a qualidade do número. | sim (após 86400 s) |
| [132000](https://waiaconnect.com/pt/erros/132000) | Variáveis que não conferem | Enviar um valor para cada {{n}} do modelo, em ordem; o mais comum: o modelo leva um arquivo no cabeçalho e o envio saiu sem ele. | não |
| [130472](https://waiaconnect.com/pt/erros/130472) | Destinatário num experimento | Não depende da mensagem nem do número; tentar de novo não adianta. | não |
| [131005](https://waiaconnect.com/pt/erros/131005) | Acesso negado pela Meta | Ver no WhatsApp Manager › Qualidade da conta se há restrição ou revisão; testar uma mensagem pelo WhatsApp Manager (se a Meta também recusar, é da Meta); pedir revisão ou abrir um caso na Meta e avançar a verificação… | não |
| [131053](https://waiaconnect.com/pt/erros/131053) | Erro ao enviar o arquivo | Conferir o tipo e o tamanho do arquivo e que o link aponte direto para o arquivo. | não |
| [10](https://waiaconnect.com/pt/erros/10) | Envio recusado por permissão | Conferir no WhatsApp Manager o status do número e da conta: se aparecer limitado ou bloqueado, a Meta diz qual parte (número, conta do WhatsApp, empresa ou app) e com qual código. | não |
| [131031](https://waiaconnect.com/pt/erros/131031) | Conta do WhatsApp restrita | Ver a saúde da conta e do número: se aparece bloqueada ou restrita, ver o motivo no WhatsApp Manager › Qualidade da conta e pedir revisão. | não |
| [130497](https://waiaconnect.com/pt/erros/130497) | Não pode escrever para esse país | Veja o status da conta na Meta (Business Support Home, ou a conta do WhatsApp Business › Qualidade e limites) e recorra se for o caso. | não |
| [132001](https://waiaconnect.com/pt/erros/132001) | Modelo inexistente nesse idioma | Um modelo se identifica por nome + idioma exatos: conferir os dois e que esteja aprovado para esse número. | não |
| [100](https://waiaconnect.com/pt/erros/100) | Parâmetro inválido no envio | Costuma ser o destino (só dígitos, formato internacional completo, sem 0 inicial) ou um texto de mais de 4096 caracteres. | não |
| [131009](https://waiaconnect.com/pt/erros/131009) | Parâmetro inválido para o modelo | Conferir: quantidade de variáveis (cabeçalho e corpo à parte), idioma EXATO do modelo, variáveis vazias ou com quebras de linha, parâmetros de botão que o modelo não tem e o destino em formato internacional (só… | não |
| [131000](https://waiaconnect.com/pt/erros/131000) | Erro genérico da Meta | Tentar de novo em alguns minutos. | sim (após 300 s) |
| [132018](https://waiaconnect.com/pt/erros/132018) | Quebra de linha num parâmetro | Trocar as quebras de linha por « · » ou vírgulas e juntar os espaços. | não |
| [131048](https://waiaconnect.com/pt/erros/131048) | Envios travados por spam | Baixar o volume, enviar só a quem aceitou receber e conferir a qualidade do número no WhatsApp Manager antes de voltar a subir. | sim (após 3600 s) |
| [131056](https://waiaconnect.com/pt/erros/131056) | Mensagens demais para uma pessoa | Espaçar as mensagens para essa pessoa; o Connect tenta de novo com espera. | sim (após 60 s) |
| [130429](https://waiaconnect.com/pt/erros/130429) | Mensagens demais por segundo | Tente de novo em instantes e envie mais devagar. | sim (após 60 s) |
| [131051](https://waiaconnect.com/pt/erros/131051) | Tipo de mensagem não suportado | Envie um tipo de mensagem suportado (texto, modelo, imagem, documento…). | não |
| [132012](https://waiaconnect.com/pt/erros/132012) | Formato das variáveis incorreto | Enviar cada parâmetro com o tipo que o modelo pede (texto, imagem, documento, moeda, data). | não |
| [131021](https://waiaconnect.com/pt/erros/131021) | Envio para o próprio número | Envie para outro número; para testar, use um telefone diferente do conectado. | não |
| [190](https://waiaconnect.com/pt/erros/190) | Permissão de acesso expirada | Reconecte seu número pelo painel: isso gera uma permissão nova. | não |

## Como usar

```js
const { explainMetaError } = require("./explain.js");
const e = explainMetaError(131047, "pt");
// { code: '131047', title, explanation, action, retryable: false, retryAfterSeconds: null, url, ... } — null if unknown
```

```python
from explain import explain_meta_error
e = explain_meta_error(131047, "pt")
```

```bash
node --test whatsapp-error-codes/            # Node tests
python -m unittest discover -s whatsapp-error-codes   # Python tests
```

Cada entrada tem `code`, `family`, `official` (false = não está nas páginas da Meta, observado por nós), `scope`, `category`, `retryable`, `retryAfterSeconds`, `responsible`, `title` / `explanation` / `action` / `url` por idioma (`en`, `es`, `pt`, `it`), `sourceUrls`, `verifiedOn` e `origen` (`oficial` = nas páginas da Meta, `observado` = observado por nós; vai no fim de cada entrada e como última coluna do CSV, sem mudar os campos anteriores).

Os mesmos arquivos são servidos em https://waiaconnect.com/data/whatsapp-error-codes.json · https://waiaconnect.com/data/whatsapp-error-codes.csv

## Fontes

Os códigos e as famílias vêm das páginas oficiais da Meta, lidas em 2026-11-30:

- https://developers.facebook.com/documentation/business-messaging/whatsapp/support/error-codes
- https://developers.facebook.com/documentation/business-messaging/whatsapp/embedded-signup/errors
- https://developers.facebook.com/documentation/business-messaging/whatsapp/support/health-status

As explicações, o que fazer, se vale tentar de novo e quem age são nossas (WAIA Connect), escritas a partir dessas páginas e do que vemos ao enviar mensagens e cadastrar números; não são texto da Meta. Códigos com `official: false` não estão nas páginas da Meta. Na dúvida, vale a documentação da Meta.

## Licença

Os dados (`whatsapp-error-codes.json`, `.csv`) têm licença [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) — veja [LICENSE-DATA](LICENSE-DATA). Atribuição: **WAIA Connect — waiaconnect.com**. O código (`explain.*`, `examples/`, `n8n/`) é MIT, como o resto do repo.

<sub>Gerado a partir do catálogo do WAIA Connect; não editar à mão (as mudanças são sobrescritas).</sub>
