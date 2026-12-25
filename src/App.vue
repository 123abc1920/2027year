<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { motion, AnimatePresence, useSpring } from 'motion-v'
import confetti from 'canvas-confetti';

import Navbar from "./components/Navbar.vue";
import TextCard from "./components/TextCard.vue";
import ImageCard from "./components/ImageCard.vue";
import BigImage from "./components/BigImage.vue";

import testImg from "./assets/test.png";

const isCurtains = ref(true);

const openedId = ref(null);

const images = ref([
  { id: 1, content: testImg },
  { id: 2, content: testImg },
  { id: 3, content: testImg },
  { id: 4, content: testImg },
  { id: 5, content: testImg },
  { id: 6, content: testImg },
  { id: 7, content: testImg },
  { id: 8, content: testImg },
  { id: 9, content: testImg },
  { id: 10, content: testImg },
  { id: 11, content: testImg },
  { id: 12, content: testImg },
]);

const texts = ref([
  {
    id: 1,
    content:
      "Some quick example text to build on the card title and make up the bulk of the card's content.",
  },
  {
    id: 2,
    content:
      "Some quick example text to build on the card title and make up the bulk of the card's content.",
  },
  {
    id: 3,
    content:
      "Some quick example text to build on the card title and make up the bulk of the card's content.",
  },
  {
    id: 4,
    content:
      "Some quick example text to build on the card title and make up the bulk of the card's content.",
  },
  {
    id: 5,
    content:
      "Some quick example text to build on the card title and make up the bulk of the card's content.",
  },
  {
    id: 6,
    content:
      "Some quick example text to build on the card title and make up the bulk of the card's content.",
  },
  {
    id: 7,
    content:
      "Some quick example text to build on the card title and make up the bulk of the card's content.",
  },
  {
    id: 8,
    content:
      "Some quick example text to build on the card title and make up the bulk of the card's content.",
  },
  {
    id: 9,
    content:
      "Some quick example text to build on the card title and make up the bulk of the card's content.",
  },
  {
    id: 10,
    content:
      "Some quick example text to build on the card title and make up the bulk of the card's content.",
  },
  {
    id: 11,
    content:
      "Some quick example text to build on the card title and make up the bulk of the card's content.",
  },
  {
    id: 12,
    content:
      "Some quick example text to build on the card title and make up the bulk of the card's content.",
  },
]);

const currentIndex = ref(0);
const radius = ref(650);

let animationId = null;
let snowflake = confetti.shapeFromPath({
  path: 'M8 16a.5.5 0 0 1-.5-.5v-1.293l-.646.647a.5.5 0 0 1-.707-.708L7.5 12.793V8.866l-3.4 1.963-.496 1.85a.5.5 0 1 1-.966-.26l.237-.882-1.12.646a.5.5 0 0 1-.5-.866l1.12-.646-.884-.237a.5.5 0 1 1 .26-.966l1.848.495L7 8 3.6 6.037l-1.85.495a.5.5 0 0 1-.258-.966l.883-.237-1.12-.646a.5.5 0 1 1 .5-.866l1.12.646-.237-.883a.5.5 0 1 1 .966-.258l.495 1.849L7.5 7.134V3.207L6.147 1.854a.5.5 0 1 1 .707-.708l.646.647V.5a.5.5 0 1 1 1 0v1.293l.647-.647a.5.5 0 1 1 .707.708L8.5 3.207v3.927l3.4-1.963.496-1.85a.5.5 0 1 1 .966.26l-.236.882 1.12-.646a.5.5 0 0 1 .5.866l-1.12.646.883.237a.5.5 0 1 1-.26.966l-1.848-.495L9 8l3.4 1.963 1.849-.495a.5.5 0 0 1 .259.966l-.883.237 1.12.646a.5.5 0 0 1-.5.866l-1.12-.646.236.883a.5.5 0 1 1-.966.258l-.495-1.849-3.4-1.963v3.927l1.353 1.353a.5.5 0 0 1-.707.708l-.647-.647V15.5a.5.5 0 0 1-.5.5z',
});

function randomInRange(min, max) {
  return Math.random() * (max - min) + min;
}

onMounted(() => {
  const frame = () => {
    if (Math.random() < 0.4) {
      confetti({
        particleCount: 1,
        startVelocity: 0,
        ticks: 300,
        origin: {
          x: Math.random(),
          y: (Math.random() * 0.8) - 0.2
        },
        colors: ['#ffffff'],
        shapes: [snowflake],
        gravity: randomInRange(0.4, 0.6),
        scalar: randomInRange(1.5, 2.5),
        drift: randomInRange(-0.4, 0.4)
      });
    }
    animationId = requestAnimationFrame(frame);
  };

  frame();
});

onUnmounted(() => {
  cancelAnimationFrame(animationId);
  confetti.reset();
});

function handleScreenClick(event) {
  isCurtains.value = false;
}

onMounted(() => {
  window.addEventListener('click', handleScreenClick)
})

onUnmounted(() => {
  window.removeEventListener('click', handleScreenClick)
})

const parentVariants = {
  initial: {},
  animate: {},
  exit: {
    transition: { when: 'afterChildren' }
  }
}

const leftCurtainVariants = {
  initial: { x: 0 },
  animate: { x: 0 },
  exit: { x: '-100%', transition: { duration: 2, ease: 'linear' } }
}

const rightCurtainVariants = {
  initial: { x: 0 },
  animate: { x: 0 },
  exit: { x: '100%', transition: { duration: 2, ease: 'linear' } }
}

const rotateX = useSpring(0)
const rotateY = useSpring(0)

const glowAnimate = {
  filter: [
    'drop-shadow(0 0 6px rgba(238, 227, 229, 0.6)) drop-shadow(0 0 18px rgba(238, 227, 229, 0.5))',
    'drop-shadow(0 0 2px rgba(238, 227, 229, 0.2)) drop-shadow(0 0 4px rgba(238, 227, 229, 0.1))',
    'drop-shadow(0 0 6px rgba(238, 227, 229, 0.6)) drop-shadow(0 0 18px rgba(238, 227, 229, 0.5))',
  ],
}

const glowTransition = {
  duration: 2,
  repeat: Infinity,
  ease: 'easeInOut',
}
</script>

<template>
  <svg style="position: fixed;" xmlns="http://www.w3.org/2000/svg" fill="currentColor" class="z-n1 bg-svg"
    viewBox="-5 5 16 16">
    <path
      d="M8 16a.5.5 0 0 1-.5-.5v-1.293l-.646.647a.5.5 0 0 1-.707-.708L7.5 12.793v-1.086l-.646.647a.5.5 0 0 1-.707-.708L7.5 10.293V8.866l-1.236.713-.495 1.85a.5.5 0 1 1-.966-.26l.237-.882-.94.542-.496 1.85a.5.5 0 1 1-.966-.26l.237-.882-1.12.646a.5.5 0 0 1-.5-.866l1.12-.646-.884-.237a.5.5 0 1 1 .26-.966l1.848.495.94-.542-.882-.237a.5.5 0 1 1 .258-.966l1.85.495L7 8l-1.236-.713-1.849.495a.5.5 0 1 1-.258-.966l.883-.237-.94-.542-1.85.495a.5.5 0 0 1-.258-.966l.883-.237-1.12-.646a.5.5 0 1 1 .5-.866l1.12.646-.237-.883a.5.5 0 0 1 .966-.258l.495 1.849.94.542-.236-.883a.5.5 0 0 1 .966-.258l.495 1.849 1.236.713V5.707L6.147 4.354a.5.5 0 1 1 .707-.708l.646.647V3.207L6.147 1.854a.5.5 0 1 1 .707-.708l.646.647V.5a.5.5 0 0 1 1 0v1.293l.647-.647a.5.5 0 1 1 .707.708L8.5 3.207v1.086l.647-.647a.5.5 0 1 1 .707.708L8.5 5.707v1.427l1.236-.713.495-1.85a.5.5 0 1 1 .966.26l-.236.882.94-.542.495-1.85a.5.5 0 1 1 .966.26l-.236.882 1.12-.646a.5.5 0 0 1 .5.866l-1.12.646.883.237a.5.5 0 1 1-.26.966l-1.848-.495-.94.542.883.237a.5.5 0 1 1-.26.966l-1.848-.495L9 8l1.236.713 1.849-.495a.5.5 0 0 1 .259.966l-.883.237.94.542 1.849-.495a.5.5 0 0 1 .259.966l-.883.237 1.12.646a.5.5 0 0 1-.5.866l-1.12-.646.236.883a.5.5 0 1 1-.966.258l-.495-1.849-.94-.542.236.883a.5.5 0 0 1-.966.258L9.736 9.58 8.5 8.866v1.427l1.354 1.353a.5.5 0 0 1-.707.708l-.647-.647v1.086l1.354 1.353a.5.5 0 0 1-.707.708l-.647-.647V15.5a.5.5 0 0 1-.5.5" />
  </svg>

  <AnimatePresence mode="popLayout">
    <motion.div v-if="isCurtains" :variants="parentVariants" initial="initial" animate="animate" exit="exit"
      class="position-relative z-1 row g-0 vw-100 vh-100">

      <motion.div class="z-1 bg-gradient bg-primary col vw-50 vh-100" :variants="leftCurtainVariants">
      </motion.div>
      <motion.div class="z-1 bg-gradient bg-primary col vw-50 vh-100" :variants="rightCurtainVariants">
      </motion.div>

      <div class="position-absolute top-50 start-50 translate-middle z-2 w-auto">

        <motion.h1 :key="isCurtains" :initial="{ scale: 1, opacity: 1 }"
          :animate="{ scale: 1, opacity: 1, ...glowAnimate }" :exit="{ scale: 10, opacity: 0 }"
          :transition="{ duration: 2, filter: glowTransition }" class="display-1 fw-bolder">
          2026
        </motion.h1>

        <motion.div v-if="isCurtains" :key="isCurtains" :initial="{ opacity: 1 }"
          :animate="{ opacity: 1, ...glowAnimate }" :exit="{ opacity: 0 }"
          :transition="{ duration: 1, filter: glowTransition }" class="d-flex flex-row gap-2 align-items-center w-100">
          <motion.i :animate="{ x: [-10, 0, -10] }" :transition="{ duration: 2, repeat: Infinity, ease: 'linear' }"
            class="bi bi-chevron-double-right w-100 text-end" />
          <h1 class="lead mb-0">click</h1>
          <motion.i :animate="{ x: [10, 0, 10] }" :transition="{ duration: 2, repeat: Infinity, ease: 'linear' }"
            class="bi bi-chevron-double-left w-100" />
        </motion.div>

      </div>
    </motion.div>

    <motion.main v-else class="container" :initial="{ opacity: 0 }" :animate="{ opacity: 1 }" :exit="{ opacity: 0 }"
      :transition="{ duration: 2 }">
      <div class="row">

        <div class="col-8">
          <template v-for="(item, index) in texts" :key="item.id">
            <motion.div @pressStart="openedId = index;" style="position: absolute;"
              :transition="{ duration: 1, ease: 'backOut' }" :animate="{
                x: -650 + Math.cos(((index - currentIndex) / texts.length) * 2 * Math.PI) * radius,
                y: 200 + Math.sin(((index - currentIndex) / texts.length) * 2 * Math.PI) * radius,
                scale: index === currentIndex % texts.length ? 1.1 : 0.7,
                filter: index === currentIndex % texts.length ? 'saturate(100%) blur(0px)' : 'saturate(60%) blur(2px)',
                opacity: index === currentIndex % texts.length ? 1 : 0.8,
              }">
              <ImageCard :image="images[index].content" />
            </motion.div>

            <motion.div style="position: absolute;" :transition="{ duration: 1, ease: 'backOut' }" :animate="{
              x: 1050 - Math.cos(((index + currentIndex) / texts.length) * 2 * Math.PI) * radius,
              y: 200 + Math.sin(((index + currentIndex) / texts.length) * 2 * Math.PI) * radius,
              scale: (index + currentIndex) % texts.length === 0 ? 1.1 : 0.7,
              filter: (index + currentIndex) % texts.length === 0
                ? 'saturate(100%) blur(0px)'
                : 'saturate(60%) blur(2px)',
              opacity: (index + currentIndex) % texts.length === 0 ? 1 : 0.8,
            }">
              <TextCard :text="item.content" />
            </motion.div>
          </template>
        </div>


        <motion.div class="col-4 vh-100 d-flex flex-column justify-content-center align-items-center">
          <motion.div class="mb-5" :animate="{
            y: [-20, 0, -20],
          }" :transition="{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut'
          }">
            <motion.i :animate="{
              filter: [
                'drop-shadow(0 0 6px rgba(165, 77, 150, 1)) drop-shadow(0 0 18px rgba(165, 77, 150, 0.9))',
                'drop-shadow(0 0 2px rgba(165, 77, 150, 0.2)) drop-shadow(0 0 4px rgba(165, 77, 150, 0.1))',
                'drop-shadow(0 0 6px rgba(165, 77, 150, 1)) drop-shadow(0 0 18px rgba(165, 77, 150, 0.9))',
              ],
            }" :transition="{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }" class="bi bi-chevron-double-down text-secondary fs-1" />
          </motion.div>
          <div class="card border-primary bg-transparent p-4">
            <motion.button @pointerdown="currentIndex++" class="btn btn-secondary p-3" :animate="{
              y: -50,
            }" :whilePress="{ y: 50 }" :transition="{ type: 'spring', mass: 10, stiffness: 300, damping: 70 }" />
          </div>
        </motion.div>

      </div>
    </motion.main>
  </AnimatePresence>

  <Teleport to="body">
    <AnimatePresence>
      <motion.div v-if="openedId !== null" :key="openedId" :initial="{ opacity: 0 }" :animate="{ opacity: 1 }"
        :exit="{ opacity: 0 }" :transition="{ duration: 1 }" @click.self="openedId = null"
        class="position-absolute top-50 start-50 vw-100 vh-100 translate-middle bg-primary bg-opacity-75 d-flex flex-column justify-content-center align-items-center">

        <motion.div v-if="openedId !== null" :key="openedId" class="user-select-none no-touch-actions"
          :style="{ transformPerspective: 800, rotateX, rotateY }" :initial="{ y: -200 }" :animate="{ y: 0 }"
          :exit="{ y: -200 }" :transition="{ duration: 1 }" @pan="(_, info) => {
            rotateY.set(info.offset.x / 8)
            rotateX.set(-info.offset.y / 8)
          }" @pan-end="() => {
            rotateX.set(0)
            rotateY.set(0)
          }">
          <BigImage :image="images[openedId].content" class="pe-none" />
        </motion.div>

      </motion.div>
    </AnimatePresence>
  </Teleport>
</template>

<style scoped>
.bg-svg {
  fill: #52396f;
  opacity: 0.95;
  filter:
    drop-shadow(-8px -8px 14px rgba(132, 95, 173, 0.55)) drop-shadow(10px 10px 16px rgba(28, 15, 43, 0.85));
}


.no-touch-actions {
  touch-action: none;
  -webkit-user-drag: none;
}
</style>
