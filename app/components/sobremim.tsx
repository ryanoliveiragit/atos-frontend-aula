interface SobreMimProps {
  descricao: string;
}

export const SobreMim = ({descricao}: SobreMimProps) => {
  return (
    <section className="max-w-lg mb-8 text-center">
      <h2 className="text-xl font-semibold mb-2 text-foreground">Sobre mim</h2>
      <p className="text-muted-foreground">
        {descricao}
      </p>
    </section>
  );
};