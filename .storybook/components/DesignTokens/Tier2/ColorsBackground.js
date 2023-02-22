import React, { Component } from 'react';
import { Section, Grid, GridItem } from '../../../../src';
import { TokenSpecimen } from '../../TokenSpecimen/TokenSpecimen';
import tokens from '../../../data/tokens.json';

export class ColorsBackground extends Component {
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
