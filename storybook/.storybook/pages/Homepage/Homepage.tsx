import React from 'react';

import { Main } from '../../../src/components/Main/Main';
import { LayoutContainer } from '../../../src/components/LayoutContainer/LayoutContainer';
import { Hero } from '../../../src/components/Hero/Hero';
import { Section } from '../../../src/components/Section/Section';
import { Grid } from '../../../src/components/Grid/Grid';
import { GridItem } from '../../../src/components/GridItem/GridItem';
import { Card } from '../../../src/components/Card/Card';
import { CardBody } from '../../../src/components/CardBody/CardBody';
import { CardFooter } from '../../../src/components/CardFooter/CardFooter';
import { Heading } from '../../../src/components/Heading/Heading';
import { TextPassage } from '../../../src/components/TextPassage/TextPassage';
import { Button } from '../../../src/components/Button/Button';

import { GlobalHeader } from '../../recipes/GlobalHeader/GlobalHeader';
import { GlobalFooter } from '../../recipes/GlobalFooter/GlobalFooter';

export const Homepage: React.FC = () => (
  <body>
    <GlobalHeader />
    <Main>
      <Hero imgSrc="https://via.placeholder.com/1200x650" imgAlt="Hero Alt Txt">
        <Heading tagName="h1">Hero title</Heading>
        <TextPassage className="cn-u-margin-top-lg">
          This is the hero description
        </TextPassage>
      </Hero>
      <LayoutContainer>
        <Section title="Section 1 Title" description="Section 1 description">
          <Grid variant="1-3up">
            <GridItem>
              <Card className="cn-u-padding-top-md">
                <CardBody>
                  <Heading tagName="h3" className="cn-c-card__title">
                    Card 1
                  </Heading>
                  <TextPassage className="cn-c-card__description">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                    do eiusmod tempor incididunt ut labore et dolore magna
                    aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                    ullamco laboris nisi ut aliquip ex ea commodo consequat.
                  </TextPassage>
                </CardBody>
                <CardFooter>
                  <Button variant="primary" text="Card Button" />
                </CardFooter>
              </Card>
            </GridItem>
            <GridItem>
              <Card className="cn-u-padding-top-md">
                <CardBody>
                  <Heading tagName="h3" className="cn-c-card__title">
                    Card 2
                  </Heading>
                  <TextPassage className="cn-c-card__description">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                    do eiusmod tempor incididunt ut labore et dolore magna
                    aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                    ullamco laboris nisi ut aliquip ex ea commodo consequat.
                  </TextPassage>
                </CardBody>
                <CardFooter>
                  <Button variant="primary" text="Card Button" />
                </CardFooter>
              </Card>
            </GridItem>
            <GridItem>
              <Card className="cn-u-padding-top-md">
                <CardBody>
                  <Heading tagName="h3" className="cn-c-card__title">
                    Card 3
                  </Heading>
                  <TextPassage className="cn-c-card__description">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                    do eiusmod tempor incididunt ut labore et dolore magna
                    aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                    ullamco laboris nisi ut aliquip ex ea commodo consequat.
                  </TextPassage>
                </CardBody>
                <CardFooter>
                  <Button variant="primary" text="Card Button" />
                </CardFooter>
              </Card>
            </GridItem>
          </Grid>
        </Section>
        <Section title="Section 2 Title" description="Section 2 description">
          <TextPassage>
            <h1>Heading 1</h1>
            <p>
              A text passage contains arbitrary text that might come from a CMS.
              It should live within a container that caps the line length of the
              text to avoid a straining reading experience.
            </p>

            <h2>Heading 2</h2>

            <p>
              This is another paragraph of text. Lorem ipsum dolor sit amet,
              consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
              labore et dolore magna aliqua. Ut enim ad minim veniam, quis
              nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
              consequat.
            </p>

            <ul>
              <li>Here is a unordered list item</li>
              <li>Here is a unordered list item</li>
              <li>Here is a unordered list item</li>
              <li>Here is a unordered list item</li>
            </ul>

            <h3>Heading 3</h3>

            <ol>
              <li>Here is a unordered list item</li>
              <li>Here is a unordered list item</li>
              <li>Here is a unordered list item</li>
              <li>Here is a unordered list item</li>
            </ol>

            <p>
              <a href="#">Lorem ipsum dolor sit amet</a>, consectetur adipiscing
              elit, sed do eiusmod tempor incididunt ut labore et dolore magna
              aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco
              laboris nisi ut aliquip ex ea commodo consequat.
            </p>

            <blockquote>
              <p>This is a quotation from something.</p>
              <cite>Cite source</cite>
            </blockquote>

            <h4>Heading 4</h4>

            <p>
              This is another paragraph of text. Lorem ipsum dolor sit amet,
              consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
              labore et dolore magna aliqua. Ut enim ad minim veniam, quis
              nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
              consequat.
            </p>
            <p>
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat.
            </p>

            <h5>Heading 5</h5>

            <p>
              This is another paragraph of text. Lorem ipsum dolor sit amet,
              consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
              labore et dolore magna aliqua. Ut enim ad minim veniam, quis
              nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
              consequat.
            </p>

            <p>That is all.</p>
          </TextPassage>
        </Section>
      </LayoutContainer>
    </Main>
    <GlobalFooter />
  </body>
);
