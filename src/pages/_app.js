import Layout from '../components/Layout';
import '../styles/globals.css';

export default function App({ Component, pageProps }) {
  // Allow pages to opt out of the default layout
  const getLayout = Component.getLayout || ((page) => <Layout>{page}</Layout>);
  return getLayout(<Component {...pageProps} />);
}
