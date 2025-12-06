import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';

import Heading from '@theme/Heading';
import styles from './index.module.css';

const chapters = [
  {
    title: 'Chapter 1: The Spark of Life',
    link: '/chapter-1/lesson-1-1-blinking-an-led',
    description: (
      <>
        Learn the absolute basics of electronics and programming by making an LED blink, reading a sensor, and building your first smart device.
      </>
    ),
  },
  {
    title: 'Chapter 2: Movement and Control',
    link: '/chapter-2/lesson-2-1-controlling-a-servo',
    description: (
      <>
        Dive into the world of motors. Learn to control servos for precision, DC motors for speed, and stepper motors for accuracy.
      </>
    ),
  },
  {
    title: 'Chapter 3: Intermediate Sensing',
    link: '/chapter-3/lesson-3-1-measuring-distance-with-ultrasound',
    description: (
      <>
        Expand your device's awareness of the world by using ultrasonic distance sensors and reading environmental data like temperature and humidity.
      </>
    ),
  },
  {
    title: 'Chapter 4: AI on the Edge',
    link: '/chapter-4/lesson-4-1-what-is-ai-on-the-edge',
    description: (
      <>
        An introduction to TinyML. Run your first neural network on a powerful microcontroller to make predictions and recognize patterns.
      </>
    ),
  },
];

function ChapterCard({title, description, link}) {
  return (
    <div className={clsx('col col--6', styles.cardColumn)}>
      <Link to={link} className={styles.cardLink}>
        <div className={clsx('card', styles.chapterCard)}>
          <div className="card__header">
            <Heading as="h3">{title}</Heading>
          </div>
          <div className="card__body">
            <p>{description}</p>
          </div>
        </div>
      </Link>
    </div>
  );
}

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          The Physical AI Textbook
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/http://localhost:3000/chapter-1/lesson-1-1-blinking-an-led">
            Start Reading →
          </Link>
        </div>
      </div>
    </header>
  );
}

function ChapterCards() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {chapters.map((props, idx) => (
            <ChapterCard key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}


export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title="Welcome"
      description="A Hands-On Guide to Building Intelligent Devices">
      <HomepageHeader />
      <main>
        <ChapterCards />
      </main>
    </Layout>
  );
}