import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import under_construction_gif from '../gifs/under_construction_1.gif'

function Home() {
  return (
    <div>
      <h1>Under Construction</h1>
      <Image src={under_construction_gif} alt="Loading..." />

      <h3>
        Meanwhile, here is my links:
        <br />{' '}
        <Link href="/cv.pdf">
          - CV
        </Link>

        <br />{' '}
        <Link href="https://www.linkedin.com/in/josegabrielpereira/">
          - Linkedin
        </Link>

        <br /> {' '}
        <Link href="https://www.github.com/zegabr/">
          - Github
        </Link>
      </h3>
    </div>
  );
}

export default Home;
