export const samples = [
	{
		id: 'js',
		file: 'breathe.js',
		label: 'JavaScript',
		lang: 'js',
		code: `import { useEffect, useState } from 'react';

// Four counts in, four counts out.
const PHASES = ['inhale', 'hold', 'exhale', 'rest'];

export function useBreath(seconds = 4) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setPhase((n) => (n + 1) % PHASES.length);
    }, seconds * 1000);

    return () => clearInterval(timer);
  }, [seconds]);

  return { name: PHASES[phase], calm: true };
}`,
	},
	{
		id: 'rust',
		file: 'tide.rs',
		label: 'Rust',
		lang: 'rust',
		code: `use std::f64::consts::TAU;

/// A slow wave, sampled over time.
#[derive(Debug, Clone)]
pub struct Tide {
    height: f64,
    period: f64,
}

impl Tide {
    pub fn at(&self, hour: f64) -> f64 {
        self.height * (hour / self.period * TAU).sin()
    }
}

fn main() {
    let tide = Tide { height: 1.8, period: 12.4 };
    println!("{:.2}m at dusk", tide.at(18.5));
}`,
	},
	{
		id: 'html',
		file: 'garden.html',
		label: 'HTML',
		lang: 'html',
		code: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Evening garden</title>
  </head>
  <body>
    <!-- Best viewed after sunset -->
    <main class="garden" id="top">
      <h1>Evening garden</h1>
      <p>Jasmine, lavender, and a little rain.</p>
      <a href="/paths/moss" rel="next">
        Keep walking
      </a>
    </main>
  </body>
</html>`,
	},
	{
		id: 'clojure',
		file: 'rain.clj',
		label: 'Clojure',
		lang: 'clojure',
		code: `(ns weather.rain
  (:require [clojure.string :as str]))

;; Soft rain, one drop at a time.
(def drops ["plip" "plop" "drip"])

(defn rainfall
  "Returns n random drops as a line."
  [n]
  (->> (repeatedly n #(rand-nth drops))
       (map str/capitalize)
       (str/join " ")))

(let [line (rainfall 12)]
  (when (seq line)
    (println line)))`,
	},
];
