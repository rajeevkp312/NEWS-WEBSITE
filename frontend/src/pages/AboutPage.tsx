import Layout from '@/Components/Layout';
import About from '@/Components/About';
import { Helmet } from 'react-helmet-async';

export default function AboutPage() {
  return (
    <Layout>
      <Helmet>
        <title>About</title>
      </Helmet>
      <About />
    </Layout>
  );
}
