import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
 
export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>Hello, my name is John Adrielle Mandap, and I’m from Minalin, Pampanga.
           I’m currently a third-year college student at the University of the Assumption.
            In my free time, I enjoy listening to music, watching movies, and most importantly, spending quality time with my family.
             When it comes to food, I love Adobo, Tinola, and Sisig—they’re my comfort foods! Looking ahead, I envision myself working as a Network Administrator. 
             I’m passionate about technology and excited about building a career that allows me to solve problems and help organizations stay connected and secure.

</p>
        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}