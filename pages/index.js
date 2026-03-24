import Head from "next/head";
import Layout, { siteTitle } from "../components/layout";
import utilStyles from "../styles/utils.module.css";
import { getSortedPostsData } from "../lib/posts";
import Link from "next/link";
import Date from "../components/date";
export async function getStaticProps() {
  const allPostsData = getSortedPostsData();
  return {
    props: {
      allPostsData,
    },
  };
}
export default function Home({ allPostsData }) {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>
          Soy estudiante de Ingeniería de Software con experiencia en Angular y
          conocimientos en arquitectura de componentes y desarrollo de
          interfaces robustas. Actualmente estoy ampliando mi stack con React y
          Next.js, adoptando las tecnologías más relevantes del ecosistema
          frontend moderno. Me caracterizo por mi capacidad de adaptación, mi
          compromiso con el aprendizaje continuo y mi orientación al detalle en
          cada proyecto. Busco crecer profesionalmente, aportar en equipos de
          desarrollo y construir soluciones que generen impacto real.
        </p>
      </section>
      <section className={`${utilStyles.headingMd} ${utilStyles.padding1px}`}>
        <h2 className={utilStyles.headingLg}>Blog</h2>
        <ul className={utilStyles.list}>
          {allPostsData.map(({ id, date, title }) => (
            <li className={utilStyles.listItem} key={id}>
              <Link href={`/posts/${id}`}>{title}</Link>
              <br />
              <small className={utilStyles.lightText}>
                <Date dateString={date} />
              </small>
            </li>
          ))}
        </ul>
      </section>
    </Layout>
  );
}
