import {FC, memo} from 'react';

import Page from '../components/Layout/Page';
import Research from '../components/Sections/About';
import Contact from '../components/Sections/Contact';
import Header from '../components/Sections/Header';
import Introduction from '../components/Sections/Introduction';
import Resume from '../components/Sections/Resume';
import {homePageMeta} from '../data/data';

const Home: FC = memo(() => {
  const {title, description} = homePageMeta;
  return (
    <Page description={description} title={title}>
      <Header />
      <Introduction />
      <Research />
      <Resume />
      {/* <Portfolio /> */}
      {/* <Testimonials /> */}
      <Contact />
      {/* <Footer /> */}
    </Page>
  );
});

export default Home;
