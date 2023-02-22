import React, { Component } from 'react';
import { Section, Grid, GridItem, Heading } from '../../../../src';
import { TokenSpecimen } from '../../TokenSpecimen/TokenSpecimen';
import tokens from '../../../data/tokens.json';

export class Tier2Colors extends Component {
  render() {
    return (
      <div style={{ padding: '2rem' }}>
        <Section title="Background Colors">
          <Grid>
            {filterTokens(`cn-theme-color-background`).map(function(
              listItem,
              index
            ) {
              return (
                <GridItem key={'background-' + index}>
                  <TokenSpecimen
                    behavior="stacked"
                    name={listItem.name}
                    value={listItem.value}
                    inlineStyles={{
                      backgroundColor: `var(${listItem.name})`,
                    }}
                  />
                </GridItem>
              );
            })}
          </Grid>
        </Section>

        <Section title="Content Colors">
          <Grid>
            {filterTokens(`cn-theme-color-content`).map(function(
              listItem,
              index
            ) {
              return (
                <GridItem key={'content-' + index}>
                  <TokenSpecimen
                    behavior="stacked"
                    name={listItem.name}
                    value={listItem.value}
                    variant="typography-title"
                    inlineStyles={{
                      color: `var(${listItem.name})`,
                    }}
                  />
                </GridItem>
              );
            })}
          </Grid>
        </Section>

        <Section title="Border Colors">
          <Grid>
            {filterTokens(`cn-theme-color-border`).map(function(
              listItem,
              index
            ) {
              return (
                <GridItem key={'border-' + index}>
                  <TokenSpecimen
                    behavior="stacked"
                    name={listItem.name}
                    value={listItem.value}
                    inlineStyles={{
                      backgroundColor: 'transparent',
                      borderWidth: `4px`,
                      borderStyle: 'solid',
                      borderColor: `var(${listItem.name})`,
                    }}
                  />
                </GridItem>
              );
            })}
          </Grid>
        </Section>
      </div>
    );
  }
}

function filterTokens(prefix) {
  return Object.entries(tokens)
    .filter(([name]) => name.startsWith(prefix))
    .map(([name, { value, comment }]) => ({
      name: `--${name}`,
      value,
      comment,
    }));
}
