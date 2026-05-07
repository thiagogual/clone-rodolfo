# 📸 Como Adicionar Fotos do Rodolfo Mori

Este guia explica como adicionar as fotos do Rodolfo Mori na aplicação.

## 📁 Onde Colocar as Imagens

Coloque as imagens na pasta `public/` do projeto:

```
Isa2.00/
├── public/
│   ├── rodolfo-mori.jpg          # Foto principal (Hero)
│   ├── rodolfo-mori-avatar.jpg   # Avatar do chat
│   └── ...
```

## 🎯 Locais Para Adicionar Fotos

### 1. Foto Principal (Hero Section)

**Arquivo**: `src/components/Hero.jsx`
**Linha**: ~23

**Substituir**:
```jsx
<div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800 flex flex-col items-center justify-center">
  <Award className="w-12 h-12 text-devclub-orange mb-2" />
  <p className="text-xs font-bold text-gray-600 dark:text-gray-400">FOTO DO</p>
  <p className="text-xs font-bold text-gray-600 dark:text-gray-400">RODOLFO</p>
</div>
```

**Por**:
```jsx
<img
  src="/rodolfo-mori.jpg"
  alt="Rodolfo Mori"
  className="w-full h-full object-cover"
/>
```

---

### 2. Avatar do Chat

**Arquivo**: `src/components/ChatBox.jsx`
**Linha**: ~111

**Substituir**:
```jsx
<div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 flex items-center justify-center">
  <Bot className="w-12 h-12 text-devclub-orange" />
</div>
```

**Por**:
```jsx
<img
  src="/rodolfo-mori-avatar.jpg"
  alt="Rodolfo Mori"
  className="w-full h-full object-cover"
/>
```

---

## 📐 Especificações das Imagens

### Foto Principal (Hero)
- **Tamanho**: 400x400px (quadrada)
- **Formato**: JPG, PNG ou WebP
- **Peso máximo**: 500KB
- **Nome do arquivo**: `rodolfo-mori.jpg`

### Avatar do Chat
- **Tamanho**: 200x200px (quadrada)
- **Formato**: JPG, PNG ou WebP
- **Peso máximo**: 200KB
- **Nome do arquivo**: `rodolfo-mori-avatar.jpg`

---

## 🎨 Dicas para Melhores Resultados

### Foto Principal
- Use uma foto com fundo neutro ou transparente
- O rosto deve estar centralizado
- Boa iluminação
- Alta resolução
- Expressão profissional e amigável

### Avatar
- Pode ser a mesma foto principal ou uma versão circular
- Rosto em primeiro plano
- Recorte quadrado centralizado no rosto

---

## 🔄 Processo Completo

1. **Prepare as imagens**:
   - Redimensione para os tamanhos recomendados
   - Otimize para web (use TinyPNG, Squoosh, etc.)
   - Renomeie conforme especificado

2. **Coloque na pasta public**:
   ```bash
   Isa2.00/public/rodolfo-mori.jpg
   Isa2.00/public/rodolfo-mori-avatar.jpg
   ```

3. **Edite os componentes**:
   - Abra `src/components/Hero.jsx`
   - Substitua o código conforme indicado acima
   - Abra `src/components/ChatBox.jsx`
   - Substitua o código conforme indicado acima

4. **Teste**:
   - Salve os arquivos
   - A aplicação recarregará automaticamente
   - Verifique se as imagens aparecem corretamente

---

## ✅ Exemplo Prático

Depois de adicionar as imagens, seu código ficará assim:

### Hero.jsx (linha ~23)
```jsx
<div className="relative w-32 h-32 sm:w-40 sm:h-40 mx-auto rounded-full bg-gradient-to-br from-neon-green via-devclub-yellow to-devclub-orange p-1 shadow-2xl">
  <div className="w-full h-full rounded-full overflow-hidden bg-white dark:bg-dark-bg">
    <img
      src="/rodolfo-mori.jpg"
      alt="Rodolfo Mori"
      className="w-full h-full object-cover"
    />
  </div>
</div>
```

### ChatBox.jsx (linha ~109)
```jsx
<div className="w-full h-full rounded-full overflow-hidden bg-white dark:bg-dark-bg">
  <img
    src="/rodolfo-mori-avatar.jpg"
    alt="Rodolfo Mori"
    className="w-full h-full object-cover"
  />
</div>
```

---

## 🚨 Problemas Comuns

### Imagem não aparece
- Verifique se o arquivo está em `public/`
- Confirme o nome do arquivo (case-sensitive)
- Verifique o console do navegador (F12) para erros
- Limpe o cache do navegador (Ctrl+Shift+R)

### Imagem cortada ou distorcida
- Use `object-cover` para manter proporção
- Use imagens quadradas para melhores resultados
- Ajuste `object-position` se necessário:
  ```jsx
  className="w-full h-full object-cover object-center"
  ```

### Imagem muito grande
- Comprima a imagem antes de usar
- Converta para WebP para melhor compressão
- Use ferramentas como [TinyPNG](https://tinypng.com/)

---

## 🎬 Resultado Final

Após adicionar as fotos:
- ✅ Foto do Rodolfo aparecerá no Hero (topo da página)
- ✅ Avatar aparecerá no cabeçalho do chat
- ✅ Bordas coloridas (verde/amarelo/laranja) ao redor
- ✅ Badge "DevClub" no canto inferior direito do Hero
- ✅ Design moderno e profissional

---

Se tiver dúvidas, consulte a documentação do React sobre [assets estáticos](https://vitejs.dev/guide/assets.html).
