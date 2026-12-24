// Para adicionar um site: copie uma linha e troque os dados.
// "img" é opcional: sem ela, a miniatura é gerada automaticamente a partir do link.
const sites = [
  {grupo:'negocios', nome:'Burger House', url:'https://cardapiodigitaweb.netlify.app/', texto:'Cardápio digital com pedido pelo WhatsApp.'},
  {grupo:'negocios', nome:'Monalisa Melo Caseirinhos', url:'https://monalisamelocaseirinhos.github.io/Monalisa---Caseirinhos/', texto:'Biscoitinhos amanteigados personalizados.', img:'img/monalisa.jpg'},
  {grupo:'negocios', nome:'Petshop PP', url:'https://petshop-pp.netlify.app/', texto:'Site de petshop.'},
  {grupo:'dinheiro', nome:'Meu Caixa', url:'https://wellingtondevv.github.io/Meu-Caixa/', texto:'Controle de receitas, despesas e cartões.'},
  {grupo:'pelada', nome:'Meu Futebol', url:'https://wellingtontests.github.io/Estatistics/', texto:'Registro de jogos, estatísticas e calendário.', img:'img/meufutebol.jpg'},
  {grupo:'pelada', nome:'Boleirada', url:'https://boleirada-one.vercel.app/#/auth', texto:'App para organizar as peladas.'},
  {grupo:'pelada', nome:'Futzin', url:'https://fut-jade.vercel.app/', texto:'O racha da galera.'},
  {grupo:'palpites', nome:'Champites', url:'https://wellingtontests.github.io/Champites/', texto:'Palpites da Champions League.', img:'img/champites.jpg'},
  {grupo:'palpites', nome:'PremierLiga', url:'https://wellingtontests.github.io/Premier-Liga/', texto:'Palpites da Premier League e La Liga.', img:'img/premierliga.jpg'},
  {grupo:'palpites', nome:'Apito Inicial', url:'https://wellingtondevv.github.io/Palpites/', texto:'Palpites do Brasileirão 2026.', img:'img/palpites.jpg'}
];
// A ordem aqui é a ordem na página.
const grupos = {
  negocios:{titulo:'Negócios', resumo:'Sites para quem vende e atende clientes.'},
  dinheiro:{titulo:'Finanças', resumo:'Organização de receitas e despesas.'},
  pelada:{titulo:'Futebol', resumo:'Gestão de peladas e estatísticas.'},
  palpites:{titulo:'Bolões', resumo:'Palpites e rankings entre amigos.'}
};

const lista = document.getElementById('lista');
const filtros = document.getElementById('filtros');

const miniatura = s => s.img || `https://s.wordpress.com/mshots/v1/${encodeURIComponent(s.url)}?w=800&h=500`;

function mostrar(filtro){
  lista.innerHTML = Object.entries(grupos)
    .filter(([id]) => filtro === 'todos' || filtro === id)
    .map(([id,g]) => `<section><h2>${g.titulo}</h2><p>${g.resumo}</p><div class="grade">${
      sites.filter(s => s.grupo === id).map(s =>
        `<a class="site" href="${s.url}" target="_blank" rel="noopener">
          <div class="tela"><b aria-hidden="true">${s.nome}</b><img src="${miniatura(s)}" alt="Tela do site ${s.nome}" loading="lazy" onerror="this.remove()"></div>
          <div class="info"><h3>${s.nome}</h3><p>${s.texto}</p><span>Abrir site</span></div></a>`
      ).join('')
    }</div></section>`).join('');
  [...filtros.children].forEach(b => b.setAttribute('aria-pressed', b.dataset.f === filtro));
}

[['todos','Todos'], ...Object.entries(grupos).map(([id,g]) => [id,g.titulo])].forEach(([id,nome]) => {
  const b = document.createElement('button');
  b.textContent = nome;
  b.dataset.f = id;
  b.onclick = () => mostrar(id);
  filtros.append(b);
});
mostrar('todos');

const botaoTema = document.getElementById('tema');
const raiz = document.documentElement;
const rotulo = () => botaoTema.textContent = raiz.dataset.tema === 'escuro' ? 'Tema claro' : 'Tema escuro';
botaoTema.onclick = () => {
  raiz.dataset.tema = raiz.dataset.tema === 'escuro' ? 'claro' : 'escuro';
  try { localStorage.setItem('tema', raiz.dataset.tema); } catch {}
  rotulo();
};
rotulo();
