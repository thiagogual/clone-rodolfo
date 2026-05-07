# Informações sobre Integração com Webhook

## Endpoint
```
https://n8n-webhook.sako8u.easypanel.host/webhook/a56dc56c-84c6-401a-b64a-3bb38c41380a
```

## Formato da Requisição

O ChatBox envia requisições POST no seguinte formato:

```json
{
  "message": "Mensagem do usuário",
  "timestamp": "2025-11-10T12:00:00.000Z"
}
```

## Formato Esperado da Resposta

O webhook atualmente retorna uma resposta JSON no seguinte formato:

```json
[
  {
    "output": "E aí, meu sócio! Beleza? Me conta aí, como posso ajudar você hoje?"
  }
]
```

O código também suporta outros formatos alternativos:

```json
{
  "output": "Resposta da IA aqui"
}
```

Ou:

```json
{
  "response": "Resposta da IA aqui"
}
```

Ou:

```json
{
  "message": "Resposta da IA aqui"
}
```

## Implementação no Código

A integração está em `src/components/ChatBox.jsx`:

```javascript
const response = await fetch(WEBHOOK_URL, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    message: inputValue,
    timestamp: new Date().toISOString()
  })
});

const data = await response.json();

// Extrai a resposta do formato do webhook
let responseText = 'Desculpe, não consegui processar sua mensagem.';

if (Array.isArray(data) && data.length > 0 && data[0].output) {
  responseText = data[0].output;  // Formato atual: [{ "output": "..." }]
} else if (data.output) {
  responseText = data.output;     // Formato: { "output": "..." }
} else if (data.response) {
  responseText = data.response;   // Formato: { "response": "..." }
} else if (data.message) {
  responseText = data.message;    // Formato: { "message": "..." }
}

const aiMessage = {
  id: Date.now() + 1,
  type: 'ai',
  text: responseText
};
```

## Tratamento de Erros

- Se o webhook não responder, uma mensagem padrão de erro é exibida
- Se o formato da resposta for inesperado, tenta acessar `data.response` ou `data.message`
- Mensagem de fallback: "Desculpe, não consegui processar sua mensagem."

## Testando o Webhook

Você pode testar o webhook usando curl:

```bash
curl -X POST https://n8n-webhook.sako8u.easypanel.host/webhook/a56dc56c-84c6-401a-b64a-3bb38c41380a \
  -H "Content-Type: application/json" \
  -d '{"message": "Olá, como você pode me ajudar?", "timestamp": "2025-11-10T12:00:00.000Z"}'
```

## Modificando o Webhook

Para usar um webhook diferente, edite a constante em `src/components/ChatBox.jsx`:

```javascript
const WEBHOOK_URL = "SEU_NOVO_WEBHOOK_AQUI";
```
