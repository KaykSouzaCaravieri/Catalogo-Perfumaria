PBER PERFUMARIA — CATÁLOGO + PAINEL DE EDIÇÃO (PAGES CMS)

O QUE FOI PREPARADO
- Catálogo público em HTML, CSS e JavaScript.
- Produtos separados no arquivo data/products.json.
- Filtros, busca, ordenação e cálculo de decants preservados.
- Painel visual de edição pelo Pages CMS, sem banco de dados de produtos.
- O Pages CMS grava cada alteração como commit no GitHub.
- Campos editáveis: nome, marca, volume, preço, categoria, segmento, família olfativa, descrição, foto e exibição no catálogo.

IMPORTANTE SOBRE O PAINEL
O painel não é uma página admin.html dentro do GitHub Pages. O GitHub Pages é hospedagem estática e não protege uma área administrativa nem grava arquivos no servidor.
O painel será acessado em https://app.pagescms.org, com login e convites por e-mail. O proprietário do projeto (você) conecta o repositório GitHub e convida o cliente como colaborador. O cliente não precisa ter conta GitHub e não recebe acesso ao repositório.

COMO PUBLICAR NO GITHUB PAGES
1. Extraia este ZIP.
2. Abra a pasta catalogo-perfumaria-html no VS Code.
3. Envie o CONTEÚDO desta pasta para a raiz do repositório GitHub que publica o site. Envie também o arquivo oculto .pages.yml e a pasta data.
4. Se já existir uma pasta .git no seu computador, NÃO apague essa pasta. Se o repositório já estiver configurado, substitua os arquivos do site mantendo .git.
5. No GitHub, abra Settings > Pages e confirme que a publicação está configurada para a branch main e a pasta / (root), se esse for o padrão atual do seu projeto.
6. Aguarde o GitHub Pages publicar. Abra o endereço do site e confira se os perfumes aparecem.

COMO ATIVAR O PAINEL PAGES CMS
1. Entre em https://app.pagescms.org usando a sua conta GitHub.
2. Autorize/instale o aplicativo Pages CMS para a conta que possui o repositório.
3. Selecione o repositório do catálogo P.BER.
4. O Pages CMS vai ler o arquivo .pages.yml e mostrar a seção “Perfumes do catálogo”.
5. Abra essa seção e confira um produto existente antes de editar.
6. Vá em Collaborators > Invite collaborator e informe o e-mail do cliente.
7. O cliente recebe um convite por e-mail, entra no Pages CMS e passa a editar os perfumes e fotos permitidos. Ele não precisa de GitHub.

COMO O CLIENTE EDITA
- Para mudar preço: abrir o perfume, alterar “Preço do frasco (R$)” usando apenas números (ex.: 299 ou 199.90) e salvar.
- Para adicionar: usar a opção de adicionar item na lista “Perfumes do catálogo”, preencher nome, preço, categoria e demais campos, e salvar.
- Para esconder sem apagar: desligar “Exibir no catálogo”.
- Para excluir: usar a opção de excluir o item.
- Para trocar foto: selecionar/enviar imagem no campo “Foto do perfume”. A imagem é guardada em assets/img no repositório.

PUBLICAÇÃO DAS ALTERAÇÕES
Cada salvamento cria um commit no GitHub. Como o site é estático e lê data/products.json, o GitHub Pages publica as alterações automaticamente após atualizar a página publicada. Pode levar alguns instantes para a atualização ficar visível.

CUIDADOS
- Não apague nem renomeie data/products.json.
- Não altere a estrutura do arquivo manualmente se não souber o que está fazendo.
- Ao adicionar um produto, informe um preço numérico ou deixe vazio para “Consulte o valor”.
- Produtos desativados continuam guardados e podem ser reativados.
- O preço do decant continua calculado como 2% do preço do frasco por ml.
- O número do WhatsApp da loja continua configurado no início de js/script.js (WHATSAPP_NUMBER). Preencha com DDI + DDD + número, somente números. Exemplo: 5511999999999.

DOCUMENTAÇÃO OFICIAL
- Pages CMS: https://pagescms.org/docs/
- Início rápido: https://pagescms.org/docs/quick-start/
- Convites de colaboradores: https://pagescms.org/docs/guides/collaborators/

Identidade visual: logo P.BER e tema preto, branco e prata.
