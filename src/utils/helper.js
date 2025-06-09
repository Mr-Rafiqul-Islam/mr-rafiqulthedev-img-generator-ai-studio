import React from 'react'

export default function getRandomSeed(min, max) {
  return (Math.floor(Math.random() * (max - min)) + min).toString();
}
