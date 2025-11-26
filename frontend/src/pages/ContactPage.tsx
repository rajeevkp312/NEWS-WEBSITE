import Layout from '@/Components/Layout';
import { Helmet } from 'react-helmet-async';

export default function ContactPage() {
  return (
    <Layout>
      <Helmet>
        <title>Contact</title>
      </Helmet>
      <div className="p-4">
        <h1 className="text-2xl font-bold mb-2">Contact</h1>
        <p>Use the form or reach out via social media.</p>
      </div>
    </Layout>
  );
}
