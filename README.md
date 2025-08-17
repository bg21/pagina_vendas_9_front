# 📚 Página de Vendas - "Criando Ebooks em Tempo Recorde"

Uma página de vendas moderna e responsiva para o seu ebook, inspirada no design da Hora de Codar, mas adaptada para o mercado editorial digital.

## ✨ Características

- **Design Moderno**: Interface escura com gradientes roxos e verdes
- **Totalmente Responsiva**: Funciona perfeitamente em todos os dispositivos
- **Animações Suaves**: Efeitos visuais e transições elegantes
- **Otimizada para Conversão**: Estrutura focada em vendas
- **SEO Friendly**: Meta tags e estrutura semântica otimizadas

## 🚀 Como Usar

### 1. Abrir a Página
Simplesmente abra o arquivo `index.html` em qualquer navegador moderno.

### 2. Personalizar Conteúdo
Edite o arquivo `index.html` para personalizar:
- Títulos e textos
- Preços e ofertas
- Informações de contato
- Conteúdo do curso/ebook

### 3. Personalizar Estilos
Modifique o arquivo `styles.css` para alterar:
- Cores e gradientes
- Fontes e tamanhos
- Layout e espaçamentos
- Animações e transições

### 4. Personalizar Funcionalidades
Ajuste o arquivo `script.js` para:
- Alterar o countdown
- Modificar comportamentos de botões
- Adicionar novas funcionalidades
- Integrar com sistemas de pagamento

## 🎨 Estrutura da Página

### Seções Principais
1. **Header Banner** - Banner superior com countdown e CTA
2. **Hero Section** - Título principal e chamada para ação
3. **Stats Section** - Estatísticas e números impressionantes
4. **Benefits Section** - Lista de benefícios
5. **Journey Section** - Apresentação da jornada de aprendizado
6. **Curriculum Section** - Grade curricular com abas
7. **Method Section** - Metodologia em 4 passos
8. **Testimonials Section** - Depoimentos de alunos
9. **Community Section** - Mockup da comunidade
10. **Mentor Section** - Apresentação do mentor
11. **Offer Section** - Oferta especial com ticket
12. **Pricing Section** - Preços e planos
13. **FAQ Section** - Perguntas frequentes
14. **Footer** - Rodapé com informações legais

### Funcionalidades JavaScript
- **Countdown Timer** - Contador regressivo automático
- **Curriculum Tabs** - Sistema de abas para o currículo
- **FAQ Accordion** - Acordeão para perguntas frequentes
- **Scroll Animations** - Animações ao rolar a página
- **Responsive Header** - Header que se esconde ao rolar
- **WhatsApp Integration** - Botão flutuante do WhatsApp
- **Progress Bar** - Barra de progresso de leitura

## 🔧 Personalização

### Alterar Cores
```css
:root {
    --primary-color: #8B5CF6;      /* Roxo principal */
    --secondary-color: #10B981;    /* Verde secundário */
    --accent-color: #A855F7;       /* Roxo de destaque */
    --background-dark: #000;       /* Fundo escuro */
    --background-light: #1a1a1a;   /* Fundo claro */
}
```

### Alterar Fontes
```css
body {
    font-family: 'Sua Fonte', sans-serif;
}
```

### Alterar Countdown
```javascript
const endTime = new Date().getTime() + (8 * 60 * 60 * 1000) + (52 * 60 * 1000);
// Altere os números para definir horas e minutos
```

### Alterar WhatsApp
```javascript
const phoneNumber = '5511999999999'; // Seu número do WhatsApp
const message = 'Sua mensagem personalizada';
```

## 📱 Responsividade

A página é totalmente responsiva e se adapta a:
- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: 320px - 767px

## 🌐 Hospedagem

### Opções Recomendadas
1. **Netlify** - Deploy automático via Git
2. **Vercel** - Deploy rápido e gratuito
3. **GitHub Pages** - Hospedagem gratuita
4. **Hostinger** - Hospedagem compartilhada
5. **DigitalOcean** - VPS para mais controle

### Deploy no Netlify
1. Faça upload dos arquivos para o Netlify
2. Ou conecte seu repositório Git
3. A página será publicada automaticamente

## 📊 Analytics e Conversão

### Google Analytics
Adicione o código do Google Analytics no `<head>`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Facebook Pixel
Adicione o código do Facebook Pixel:
```html
<!-- Facebook Pixel Code -->
<script>
  !function(f,b,e,v,n,t,s)
  {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};
  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
  n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];
  s.parentNode.insertBefore(t,s)}(window, document,'script',
  'https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', 'SEU_PIXEL_ID');
  fbq('track', 'PageView');
</script>
```

## 🔒 Segurança e Performance

### Otimizações Recomendadas
- Comprimir imagens (WebP, JPEG 2000)
- Minificar CSS e JavaScript
- Ativar compressão GZIP
- Usar CDN para fontes e ícones
- Implementar cache de navegador

### SSL/HTTPS
- Sempre use HTTPS em produção
- Configure redirecionamento HTTP → HTTPS
- Verifique certificados SSL regularmente

## 📞 Suporte

### Antes de Pedir Ajuda
1. Verifique se todos os arquivos estão presentes
2. Confirme se o navegador está atualizado
3. Teste em modo incógnito
4. Verifique o console do navegador para erros

### Problemas Comuns
- **Página não carrega**: Verifique se todos os arquivos estão na mesma pasta
- **Estilos não aplicam**: Limpe o cache do navegador
- **JavaScript não funciona**: Verifique o console para erros
- **Responsividade quebrada**: Teste em diferentes tamanhos de tela

## 📝 Licença

Este projeto é de uso livre para fins comerciais e pessoais. Atribuição é apreciada mas não obrigatória.

## 🚀 Próximos Passos

1. **Personalize o conteúdo** para seu ebook
2. **Configure o sistema de pagamento** (Hotmart, Eduzz, etc.)
3. **Adicione suas próprias imagens** e fotos
4. **Configure analytics** para acompanhar conversões
5. **Teste em diferentes dispositivos** e navegadores
6. **Faça A/B testing** para otimizar conversões

---

**Boa sorte com suas vendas! 🎉**

Se esta página te ajudou, considere compartilhar com outros autores digitais.
