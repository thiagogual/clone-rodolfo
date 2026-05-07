# Guia de Personalização

## 🎨 Alterando Cores

### Tema Verde Neon (Padrão)

As cores principais estão definidas em `tailwind.config.js`:

```javascript
colors: {
  'neon-green': '#00ff88',      // Verde neon principal
  'dark-bg': '#0a0a0a',         // Fundo escuro
  'dark-card': '#1a1a1a',       // Cards no modo escuro
}
```

### Como Mudar para Outras Cores

**Exemplo: Azul Neon**
```javascript
colors: {
  'neon-green': '#00d4ff',      // Azul neon
  'dark-bg': '#0a0a0a',
  'dark-card': '#1a1a1a',
}
```

**Exemplo: Roxo Neon**
```javascript
colors: {
  'neon-green': '#b24bf3',      // Roxo neon
  'dark-bg': '#0a0a0a',
  'dark-card': '#1a1a1a',
}
```

## ✏️ Alterando Textos

### Título Principal
Em `src/App.jsx`, linha ~13:

```jsx
<h1 className="...">
  Bem-vindo à Rodolfo Mori IA
</h1>
```

### Subtítulo
Em `src/App.jsx`, linha ~16:

```jsx
<p className="...">
  Seu assistente DevClub para estudos, motivação e crescimento de carreira.
</p>
```

### Nome da Navbar
Em `src/components/Navbar.jsx`, linha ~16:

```jsx
<span className="...">
  DevClub Rodolfo Mori IA
</span>
```

### Mensagem Inicial do Chat
Em `src/components/ChatBox.jsx`, linha ~11:

```javascript
{
  id: 1,
  type: 'ai',
  text: 'Olá! Eu sou a Rodolfo Mori IA, sua assistente DevClub...'
}
```

## 🖼️ Adicionando Avatar Personalizado

### Substituir Ícone do Bot por Imagem

Em `src/components/ChatBox.jsx`, linha ~78-82, substitua:

```jsx
<div className="w-full h-full rounded-full bg-white dark:bg-dark-bg flex items-center justify-center">
  <Bot className="w-12 h-12 text-neon-green" />
</div>
```

Por:

```jsx
<div className="w-full h-full rounded-full overflow-hidden">
  <img
    src="/avatar.png"
    alt="Rodolfo Mori IA"
    className="w-full h-full object-cover"
  />
</div>
```

Coloque sua imagem em `public/avatar.png`

## 🔧 Modificando Habilidades da IA

Em `src/components/Sidebar.jsx`, linha ~4-27:

```javascript
const features = [
  {
    icon: Code2,
    title: 'Seu Título Aqui',
    description: 'Sua descrição aqui.'
  },
  // Adicione mais...
];
```

### Ícones Disponíveis

Importe do `lucide-react`:
- `Code2` - Código
- `Brain` - Cérebro
- `Rocket` - Foguete
- `Heart` - Coração
- `Star` - Estrela
- `Zap` - Raio
- `Target` - Alvo

Exemplo:
```javascript
import { Code2, Brain, Rocket, Heart } from 'lucide-react';
```

## 🌐 Alterando Links

### Link do Suporte (Navbar)
Em `src/components/Navbar.jsx`, linha ~21:

```jsx
<motion.a href="https://devclub.com.br" ...>
```

### Link do Footer
Em `src/components/Footer.jsx`, linha ~15:

```jsx
<motion.a href="https://devclub.com.br" ...>
```

## 🎭 Personalizando Animações

### Velocidade das Animações de Fundo

Em `src/App.jsx`, linhas ~51-80, ajuste `duration`:

```jsx
transition={{
  duration: 8,  // Aumente para mais lento, diminua para mais rápido
  repeat: Infinity,
}}
```

### Animação de Entrada do Chat

Em `src/components/ChatBox.jsx`, linha ~51:

```jsx
transition={{ delay: 0.2 }}  // Ajuste o delay (em segundos)
```

## 📱 Ajustando Responsividade

### Tamanho do Chat em Desktop

Em `src/components/ChatBox.jsx`, linha ~54:

```jsx
className="w-full max-w-4xl ..."  // Altere max-w-4xl para max-w-6xl, max-w-3xl, etc.
```

### Altura do Chat

Em `src/components/ChatBox.jsx`, linha ~76:

```jsx
<div className="h-96 ...">  // Altere h-96 para h-64, h-screen, etc.
```

## 🔤 Alterando Fonte

### Instalando Nova Fonte

1. Adicione no `index.html` (head):

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap" rel="stylesheet">
```

2. Atualize em `tailwind.config.js`:

```javascript
fontFamily: {
  sans: ['Poppins', 'system-ui', 'sans-serif'],
}
```

## 💬 Frases Motivacionais

Em `src/components/Sidebar.jsx`, linha ~68:

```jsx
<p className="...">
  "Sua frase motivacional aqui"
  <span className="...">- Seu Nome</span>
</p>
```

## 🎯 Dicas Rápidas

- Teste sempre após cada mudança com `npm run dev`
- Use o DevTools do navegador (F12) para inspecionar elementos
- As classes do Tailwind podem ser editadas diretamente nos componentes
- Para mudanças de cores globais, prefira editar `tailwind.config.js`
