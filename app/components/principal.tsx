import ListaAlunos from "./json-server";
import { Projetos } from "./projetos";
import { SobreMim } from "./sobremim";
import CepConsulta from "./viacep";


export const ComponenteTeste = () => {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center p-6">
      
      {/* Header fixo no topo */}
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-bold text-foreground mb-2">Ryan Oliveira</h1>
        <p className="text-muted-foreground text-lg">Frontend Developer & UI Designer</p>
      </header>

      {/* Grid principal responsivo */}
      <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        
        {/* Coluna esquerda - Info pessoal */}
        <section className="lg:col-span-1 flex flex-col gap-6">
          <SobreMim
            descricao="Apaixonado por tecnologia, café ☕ e interfaces bonitas.  
            Desenvolvo aplicações modernas com React, Next.js e TailwindCSS."
          />
          <Projetos />
        </section>
        
        {/* Coluna direita - Componentes práticos */}
        <section className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-card border border-border rounded-lg p-1 shadow-sm">
            <CepConsulta />
          </div>
          <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
            <ListaAlunos />
          </div>
        </section>
        
      </div>

      {/* Footer fixo na parte inferior */}
      <footer className="text-muted-foreground text-sm text-center mt-auto">
        © {new Date().getFullYear()} Ryan Oliveira — Todos os direitos reservados.
      </footer>
    </div>
  );
};