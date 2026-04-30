type Post = {
  slug: string;
  titulo: string;
  descricao: string;
};

const posts: Post[] = [
  {
    slug: "html-basico",
    titulo: "HTML Básico",
    descricao: "Aprenda a estrutura básica do HTML.",
  },
  {
    slug: "css-flexbox",
    titulo: "CSS Flexbox",
    descricao: "Aprenda a alinhar elementos com Flexbox.",
  },
  {
    slug: "javascript-dom",
    titulo: "JavaScript DOM",
    descricao: "Manipule elementos com JavaScript.",
  },
];

export default async function BlogDetalhePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const post = posts.find((item) => item.slug === slug);

  if (!post) {
    return (
      <section className="bg-white p-8 rounded-xl shadow">
        <h1 className="text-2xl font-bold text-red-600">
          Post não encontrado
        </h1>
      </section>
    );
  }

  return (
    <section className="bg-white p-8 rounded-xl shadow">
      <h1 className="text-3xl font-bold mb-4">{post.titulo}</h1>
      <p className="text-lg">{post.descricao}</p>
      <p className="mt-4 text-sm text-gray-500">
        Post: {slug}
      </p>
    </section>
  );
}