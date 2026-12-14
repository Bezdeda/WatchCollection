<script setup>
import PageIntro from '../components/PageIntro.vue'

const movements = [
  { title: 'Quartz', text: 'Batéria napája obvod s kremenným kryštálom. Hodinky idú aj vtedy, keď ich niekoľko týždňov nenosíš.' },
  { title: 'Ručný náťah', text: 'Otáčaním korunky napínaš pružinu. Keď sa rezerva chodu minie, strojček sa zastaví a treba ho znova natiahnuť.' },
  { title: 'Automat', text: 'Pohyb ruky roztáča rotor, ktorý naťahuje pružinu. Pri pravidelnom nosení tak hodinky získavajú energiu priamo na zápästí.' },
]
</script>

<template>
  <PageIntro label="Sprievodca" title="Čo poháňa hodinky?" />
  <section class="cards" aria-label="Typy strojčekov">
    <article v-for="(movement, index) in movements" :key="movement.title">
      <span class="label">0{{ index + 1 }}</span>
      <h2>{{ movement.title }}</h2>
      <p>{{ movement.text }}</p>
    </article>
  </section>
</template>
