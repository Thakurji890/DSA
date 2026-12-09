/// <reference path="./global.d.ts" />
// @ts-check

/**
 * Get the first card in the given deck
 *
 * @param {Card[]} deck
 *
 * @returns {Card} the first card in the deck
 */
export function getFirstCard([firstCard]) {
  return firstCard;
}

/**
 * Get the second card in the given deck
 *
 * @param {Card[]} deck
 *
 * @returns {Card} the second card in the deck
 */
export function getSecondCard([, secondCard]) {
  return secondCard;
}

/**
 * Switch the position of the two cards
 *
 * @param {[Card, Card]} deck
 *
 * @returns {[Card, Card]} new deck with the 2 cards swapped
 */
export function swapTwoCards([firstCard, secondCard]) {
  return [secondCard, firstCard];
}

/**
 * Rotate (shift) the position of the three cards (by one position)
 *
 * @param {[Card, Card, Card]} deck
 *
 * @returns {[Card, Card, Card]} new deck with the 3 cards shifted
 */
export function shiftThreeCardsAround([firstCard, secondCard, thirdCard]) {
  return [secondCard, thirdCard, firstCard];
}

/**
 * Grab the chosen pile from the available piles
 *
 * @param {{ chosen: Card[], disregarded: Card[] }} piles
 *
 * @returns {Card[]} the pile identified by the chosen key
 */
export function pickNamedPile({ chosen }) {
  return chosen;
}

/**
 * Swap the chosen pile for the disregarded pile and the disregarded pile for the chosen pile
 *
 * @param {{ chosen: Card[], disregarded: Card[] }} piles
 *
 * @returns {{ chosen: Card[], disregarded: Card[] }} new piles object with the two piles swapped
 */
export function swapNamedPile({ chosen: disregarded, disregarded: chosen }) {
  return { chosen, disregarded };
}