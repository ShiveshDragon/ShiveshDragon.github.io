import React,{useEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/jetbrains-mono/400.css';
import './styles.css';
import { profile, project, interests } from './content';
import { BlochSphere } from './components/BlochSphere';
const links=[['About','#about'],['Project','#project'],['Quantum Lab','#lab'],['Contact','#contact']];
function External({href,children,kind='secondary'}:{href:string;children:React.ReactNode;kind?:string}){return <a className={'button '+kind} href={href} target="_blank" rel="noopener noreferrer">{children}</a>}
function App(){
  const [menu,setMenu]=useState(false);
  useEffect(()=>{const change=()=>{setMenu(false);if(location.hash==='#case-study')location.replace('#project')};change();window.addEventListener('hashchange',change);return()=>window.removeEventListener('hashchange',change)},[]);
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header><nav className="shell nav"><a className="brand" href="#home" aria-label="Home">sr<span>.</span></a><button className="menu-button" aria-expanded={menu} onClick={()=>setMenu(!menu)} aria-label="Toggle navigation">{menu?'Close':'Menu'}</button><div className={'nav-links '+(menu?'open':'')}>{links.map(([label,url])=><a href={url} key={url} onClick={()=>setMenu(false)}>{label}</a>)}</div><div className="nav-social"><a href={profile.github} target="_blank" rel="noreferrer">GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></div></nav></header>
    <main id="main" className="shell">
    <section className="hero grid md:grid-cols-2" id="home"><div className="hero-copy"><div className="eyebrow"><span className="tiny-line"/> COMPUTER SCIENCE · IIIT KOTTAYAM</div><h1>Shivesh<br className="desktop-break"/> Raja T<span>.</span></h1><h2>Exploring computation<br/> beyond the classical.</h2><p>Computer science undergraduate exploring quantum computing, quantum information and the intersection of cryptography and intelligent systems.</p><div className="actions"><a className="button primary" href="#project">Explore my work</a><External href={profile.github}>GitHub</External><External href={profile.linkedin}>LinkedIn</External></div></div><BlochSphere/></section>
    <section id="about" className="section about grid md:grid-cols-[1fr_1.55fr]"><div><div className="eyebrow">ABOUT</div><h2>Beyond classical<br/> computation.</h2></div><div><p>I'm Shivesh Raja T, a Computer Science undergraduate at IIIT Kottayam. I'm interested in quantum computing and its applications, including quantum algorithms, information security and privacy-preserving machine learning.</p><p>My approach is to connect theory with hands-on experiments, learn through implementation and contribute to open-source software.</p><div className="tags"><span>Quantum computing</span><span>Quantum cryptography</span><span>Machine learning</span></div></div></section>
    <section id="project" className="section"><div className="eyebrow">FEATURED WORK</div><h2>Project</h2><div className="project-card simple-project"><div className="project-copy"><h3>{project.name}</h3><div className="subdued">{project.subtitle}</div><p>{project.description}</p><p className="research-credit">{project.credit}</p><div className="tags">{project.tags.map(s=><span key={s}>{s}</span>)}</div><div className="actions"><External href={project.url} kind="primary">View on GitHub</External></div></div></div></section>
    <section id="lab" className="section"><div className="eyebrow">QUANTUM LAB</div><h2>A space for exploration.</h2><p className="section-intro">Topics I’m interested in studying, alongside a small interactive demonstration of a single qubit.</p><div className="lab-grid grid md:grid-cols-2"><div className="interests">{interests.map(i=><div className="interest" key={i.title}><span className="symbol">{i.symbol}</span><div><h3>{i.title}</h3><p>{i.description}</p></div></div>)}</div><BlochSphere interactive/></div></section>
    <section id="contact" className="section contact grid md:grid-cols-2"><div><div className="eyebrow">CONTACT</div><h2>Let's connect.</h2><p>Open to research opportunities, technical collaborations and conversations about quantum computing.</p></div><div className="contact-links"><a href={profile.github} target="_blank" rel="noreferrer"><span><b>GitHub</b><small>@ShiveshDragon</small></span><span className="external-mark">↗</span></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><span><b>LinkedIn</b><small>Shivesh Raja T</small></span><span className="external-mark">↗</span></a></div></section>
    </main>
    <footer className="shell footer"><span>© {new Date().getFullYear()} Shivesh Raja T</span><a href="#home">Back to top ↑</a></footer>
  </>
}
createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);
