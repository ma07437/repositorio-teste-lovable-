import { useState } from "react";

const WHATSAPP = "https://wa.me/92984908759";

function App() {
  const [cep, setCep] = useState("");
  const [city, setCity] = useState("");
  const [uf, setUf] = useState("");

  const digits = cep.replace(/\D/g, "").slice(0, 8);
  const formattedCep = digits.length > 5 ? digits.replace(/^(\d{5})(\d)/, "$1-$2") : digits;

  function checkCoverage(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = [
      "Olá! Quero consultar a disponibilidade da Nio Fibra.",
      "CEP: " + (formattedCep || "Não informado"),
      "Cidade: " + (city || "Não informada"),
      "Estado: " + (uf || "Não informado"),
      "Gostaria de conhecer os planos disponíveis para meu endereço."
    ].join("\n");
    window.open(WHATSAPP + "?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
  }

  const goWhatsApp = (subject: string) => {
    const message = "Olá! Quero conhecer os planos da Nio Fibra. " + subject;
    window.open(WHATSAPP + "?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
  };

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#inicio" aria-label="Nio Fibra - início">
          <span className="brand-mark">N</span>
          <span>NIO<span className="brand-light">FIBRA</span></span>
        </a>
        <nav>
          <a href="#beneficios">Vantagens</a>
          <a href="#planos">Planos</a>
          <a href="#duvidas">Dúvidas</a>
        </nav>
        <button className="nav-cta" onClick={() => goWhatsApp("Quero contratar.")}>Fale com um consultor <span>↗</span></button>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-glow glow-one" />
        <div className="hero-glow glow-two" />
        <div className="hero-content">
          <div className="eyebrow"><span className="pulse" /> CONEXÃO QUE ACOMPANHA VOCÊ</div>
          <h1>Uma internet melhor<br />muda <span>tudo.</span></h1>
          <p className="hero-copy">Mais possibilidades para trabalhar, estudar, jogar e curtir seus momentos. Descubra as opções de internet fibra óptica da Nio para o seu endereço.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#consultar">Consultar disponibilidade <span>→</span></a>
            <a className="button button-ghost" href="#planos">Conhecer opções</a>
          </div>
          <div className="hero-proof">
            <div className="proof-icon">⌁</div>
            <div><strong>Fibra óptica</strong><small>Consulte a tecnologia disponível na sua região</small></div>
          </div>
        </div>
        <div className="hero-art" aria-label="Ilustração abstrata de conexão digital">
          <div className="orbit orbit-a" /><div className="orbit orbit-b" />
          <div className="signal signal-a" /><div className="signal signal-b" /><div className="signal signal-c" />
          <div className="core"><div className="core-inner">N<span>+</span></div></div>
          <div className="float-card card-speed"><span className="mini-icon">↗</span><div><b>Conexão</b><small>para o seu dia a dia</small></div></div>
          <div className="float-card card-home"><span className="mini-icon">⌂</span><div><b>Casa conectada</b><small>Mais possibilidades</small></div></div>
          <div className="art-caption">CONECTANDO VOCÊ AO QUE IMPORTA</div>
        </div>
        <div className="hero-bottom"><span>01 / CONEXÃO</span><span className="line" /><span>DESLIZE PARA DESCOBRIR ↓</span></div>
      </section>

      <section className="coverage section" id="consultar">
        <div className="section-kicker">ENCONTRE SUA CONEXÃO</div>
        <div className="coverage-grid">
          <div><h2>Será que a Nio<br /><span>chega até você?</span></h2><p>Informe sua região. Nossa equipe verifica a disponibilidade e apresenta as opções para o seu endereço.</p></div>
          <form className="coverage-form" onSubmit={checkCoverage}>
            <label htmlFor="cep">CEP</label>
            <input id="cep" value={formattedCep} onChange={(e) => setCep(e.target.value)} placeholder="00000-000" inputMode="numeric" maxLength={9} />
            <div className="form-row">
              <div><label htmlFor="city">Cidade</label><input id="city" value={city} onChange={(e) => setCity(e.target.value)} placeholder="Sua cidade" /></div>
              <div><label htmlFor="uf">Estado</label><select id="uf" value={uf} onChange={(e) => setUf(e.target.value)}><option value="">UF</option>{["AC","AL","AP","AM","BA","CE","DF","ES","GO","MA","MT","MS","MG","PA","PB","PR","PE","PI","RJ","RN","RS","RO","RR","SC","SP","SE","TO"].map((state) => <option key={state}>{state}</option>)}</select></div>
            </div>
            <button className="button button-primary form-button" type="submit">Consultar pelo WhatsApp <span>→</span></button>
            <small className="privacy-note">A cobertura depende da disponibilidade técnica no endereço informado.</small>
          </form>
        </div>
      </section>

      <section className="benefits section" id="beneficios">
        <div className="section-heading"><div><div className="section-kicker">FEITA PARA A SUA ROTINA</div><h2>Conexão para ir<br /><span>mais longe.</span></h2></div><p>Uma boa conexão faz diferença em cada momento. Veja o que considerar na hora de escolher sua internet.</p></div>
        <div className="benefit-grid">
          <article className="benefit-card"><div className="benefit-icon">⌁</div><h3>Fibra óptica</h3><p>Tecnologia de conexão por fibra, conforme a disponibilidade da rede na sua região.</p><span className="card-number">01</span></article>
          <article className="benefit-card"><div className="benefit-icon">⌘</div><h3>Para vários dispositivos</h3><p>Consulte opções para conectar celulares, computadores, TVs e outros aparelhos.</p><span className="card-number">02</span></article>
          <article className="benefit-card"><div className="benefit-icon">◷</div><h3>Atendimento próximo</h3><p>Converse com nossa equipe e tire suas dúvidas antes de escolher um plano.</p><span className="card-number">03</span></article>
          <article className="benefit-card"><div className="benefit-icon">⌂</div><h3>Para casa ou empresa</h3><p>Conheça as alternativas disponíveis para sua residência ou negócio.</p><span className="card-number">04</span></article>
        </div>
      </section>

      <section className="plans section" id="planos">
        <div className="section-kicker">ESCOLHA COM TRANQUILIDADE</div>
        <div className="section-heading plans-heading"><h2>O plano ideal começa<br /><span>pelo seu endereço.</span></h2><p>As velocidades, valores, benefícios e condições podem variar conforme a região. Consulte as ofertas disponíveis para você.</p></div>
        <div className="plan-grid">
          <article className="plan-card"><div className="plan-label">PARA O DIA A DIA</div><div className="plan-symbol">⌁</div><h3>Conexão essencial</h3><p>Uma opção para navegar, estudar e manter sua rotina conectada.</p><ul><li>Consulte a velocidade disponível</li><li>Verifique os equipamentos inclusos</li><li>Condições sob consulta</li></ul><button onClick={() => goWhatsApp("Quero conhecer a opção Conexão Essencial.")}>Consultar plano <span>→</span></button></article>
          <article className="plan-card plan-featured"><div className="featured-tag">MAIS POSSIBILIDADES</div><div className="plan-label">PARA TODA A FAMÍLIA</div><div className="plan-symbol">✳</div><h3>Conexão completa</h3><p>Consulte opções para vários dispositivos e diferentes atividades ao mesmo tempo.</p><ul><li>Opções de maior velocidade</li><li>Benefícios conforme a oferta local</li><li>Condições sob consulta</li></ul><button onClick={() => goWhatsApp("Quero conhecer a opção Conexão Completa.")}>Consultar plano <span>→</span></button></article>
          <article className="plan-card"><div className="plan-label">PARA EMPRESAS</div><div className="plan-symbol">▦</div><h3>Conexão negócios</h3><p>Conheça alternativas de conectividade para apoiar sua empresa.</p><ul><li>Consulte planos empresariais</li><li>Verifique cobertura no endereço</li><li>Atendimento sob consulta</li></ul><button onClick={() => goWhatsApp("Quero conhecer as opções para empresa.")}>Consultar plano <span>→</span></button></article>
        </div>
        <p className="plans-disclaimer">Planos, preços, velocidades, benefícios, disponibilidade e condições de contratação devem ser confirmados com a equipe para o endereço de instalação.</p>
      </section>

      <section className="cta-band">
        <div><div className="section-kicker">VAMOS COMEÇAR?</div><h2>Sua próxima conexão<br />está a uma mensagem.</h2><p>Fale com a equipe Nio e consulte as opções para sua região.</p></div>
        <button className="button button-light" onClick={() => goWhatsApp("Quero consultar a cobertura e as ofertas para meu endereço.")}>Chamar no WhatsApp <span>↗</span></button>
        <div className="cta-orb" />
      </section>

      <section className="faq section" id="duvidas">
        <div><div className="section-kicker">AINDA TEM DÚVIDAS?</div><h2>Perguntas<br /><span>frequentes.</span></h2></div>
        <div className="faq-list">
          <details><summary>A Nio Fibra atende todo o Brasil?</summary><p>A disponibilidade varia conforme a cidade, o bairro e o endereço. Informe seu CEP para que a equipe consulte a cobertura.</p></details>
          <details><summary>Como sei quais planos estão disponíveis?</summary><p>Envie seu CEP, cidade e estado pelo formulário de consulta. A equipe informa as opções disponíveis para seu endereço.</p></details>
          <details><summary>Os preços são iguais em todas as regiões?</summary><p>Não necessariamente. Valores, velocidades, benefícios e condições podem variar de acordo com a localidade e a oferta vigente.</p></details>
          <details><summary>Como faço para contratar?</summary><p>Entre em contato pelo WhatsApp, consulte a cobertura e confirme as condições antes de concluir a contratação.</p></details>
        </div>
      </section>

      <footer className="footer">
        <a className="brand" href="#inicio"><span className="brand-mark">N</span><span>NIO<span className="brand-light">FIBRA</span></span></a>
        <p>Conectando você ao que importa.</p>
        <div className="footer-links"><a href="#beneficios">Vantagens</a><a href="#planos">Planos</a><a href="#duvidas">Dúvidas</a><a href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp ↗</a></div>
        <small>© {new Date().getFullYear()} Nio Fibra. Consulte disponibilidade, ofertas e condições para seu endereço.</small>
      </footer>
      <a className="whatsapp-float" href={WHATSAPP + "?text=" + encodeURIComponent("Olá! Quero consultar a disponibilidade da Nio Fibra para meu endereço.")} target="_blank" rel="noreferrer" aria-label="Fale com a Nio Fibra pelo WhatsApp">✆</a>
    </main>
  );
}

export default App;