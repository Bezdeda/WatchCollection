<script setup>
import { useId } from 'vue'

const { watch } = defineProps({ watch: Object })
const id = useId()
const metal = 'url(#' + id + '-metal)'
const ink = watch.light ? '#20272b' : '#fff8e6'
const accent = watch.style === 'cocktail' ? '#f6d698' : ink
const roman = ['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII']
const field = ['field', 'king'].includes(watch.style)
</script>

<template>
  <svg class="watch" viewBox="-125 -150 250 300" role="img" :aria-label="watch.brand + ' ' + watch.name">
    <defs>
      <linearGradient :id="id + '-metal'">
        <stop stop-color="#6a7175"/>
        <stop offset=".12" stop-color="#fafafa"/>
        <stop offset=".32" stop-color="#949da4"/>
        <stop offset=".62" stop-color="#f8f8f5"/>
        <stop offset=".85" stop-color="#858f96"/>
        <stop offset="1" stop-color="#dfe4e6"/>
      </linearGradient>
      <linearGradient :id="id + '-glass'" x2=".7" y2="1">
        <stop stop-color="white" stop-opacity=".48"/>
        <stop offset=".46" stop-color="white" stop-opacity="0"/>
        <stop offset="1" stop-opacity=".35"/>
      </linearGradient>
    </defs>
    <g v-for="angle in [0,180]" :key="angle" :transform="'rotate(' + angle + ')'">
      <path d="M-59 -50L-51 -101H51L59 -50" :fill="metal"/>
      <rect x="-45" y="-155" width="90" height="78" :fill="watch.strap || metal"/>
      <path v-if="watch.strap" d="M-38 -150V-82M38 -150V-82" stroke="#fff4dd" stroke-dasharray="4 3" opacity=".55"/>
      <g v-else v-for="n in 5" :key="n" :transform="'translate(0 ' + (-159 + n * 15) + ')'">
        <rect x="-46" y="-8" width="92" height="15" rx="3" :fill="metal" stroke="#646a70"/>
        <rect x="-21" y="-8" width="42" height="15" rx="2" :fill="metal" stroke="#777"/>
      </g>
    </g>
    <g :transform="watch.id === 'sports' ? 'rotate(27)' : ''">
      <rect x="83" y="-11" width="15" height="22" rx="4" :fill="metal"/>
      <path v-for="n in 6" :key="n" :d="'M87 ' + (n*3-11) + 'h10'" stroke="#555" opacity=".65"/>
    </g>
    <path v-if="watch.style === 'prx'" d="M-84 -39L-56 -101H56L84 -39V39L56 101H-56L-84 39Z" :fill="metal"/>
    <circle r="88" :fill="watch.style === 'simple' ? '#242628' : metal" stroke="#53595c"/>
    <circle r="84" fill="none" stroke="#fff" opacity=".65"/>
    <circle v-if="watch.style === 'fluted'" r="82" fill="none" stroke="#51585f" stroke-width="8" stroke-dasharray="2 3"/>
    <g v-if="watch.style === 'diver'">
      <circle r="85" fill="#191f24"/>
      <g v-for="n in 60" :key="n" :transform="'rotate(' + n*6 + ')'">
        <text v-if="n%10 === 0" y="-73" font-size="10" fill="white">{{ n === 60 ? '▼' : n }}</text>
        <path v-else d="M0 -83v5" stroke="white" :stroke-width="n%5 ? 1 : 3"/>
      </g>
    </g>
    <g :transform="watch.style === 'diver' ? 'scale(.87)' : ''">
      <circle r="78" :fill="watch.dial" stroke="#53575a" stroke-width="3"/>
      <circle v-if="['cocktail','sunburst','roman'].includes(watch.style)" r="38" fill="none" stroke="white" stroke-width="74" stroke-dasharray=".45 1.05" opacity=".18"/>
      <circle r="77" :fill="'url(#' + id + '-glass)'"/>
      <g v-for="n in 60" :key="n" :transform="'rotate(' + n*6 + ')'">
        <path d="M0 -75v4" :stroke="ink" :stroke-width="n%5 ? .7 : 2"/>
      </g>
      <g v-for="n in 12" :key="n" :transform="'rotate(' + n*30 + ')'" :fill="accent">
        <text v-if="watch.style === 'roman'" y="-54" font-family="Georgia" font-size="15">{{ roman[n-1] }}</text>
        <text v-else-if="field || watch.style === 'simple' || (watch.style === 'cocktail' && n%2 === 0)"
          :transform="'translate(0 -61) rotate(' + (-n*30) + ')'" y="5" font-size="15">{{ n }}</text>
        <circle v-else-if="watch.style === 'diver'" cy="-62" r="5"/>
        <path v-else d="M-2.7 -69H2.7L1 -49H-1Z"/>
        <text v-if="field" :transform="'translate(0 -46) rotate(' + (-n*30) + ')'" y="3" font-size="7">{{ n+12 }}</text>
      </g>
      <text y="-25" :fill="ink" font-size="10" font-weight="bold" letter-spacing="1">{{ watch.brand.toUpperCase() }}</text>
      <text y="32" :fill="accent" font-size="6" letter-spacing="1">{{ watch.movement === 'Automat' ? 'AUTOMATIC' : watch.movement === 'Quartz' ? 'QUARTZ' : 'MECHANICAL' }}</text>
      <g v-if="!['simple','field','king'].includes(watch.style)" transform="translate(59 0)">
        <rect x="-10" y="-7" width="20" height="14" fill="#fdfbf4" stroke="#777"/>
        <text y="4" font-size="10">15</text>
      </g>
      <g v-if="watch.style === 'king'">
        <rect x="-27" y="-66" width="54" height="24" rx="3" fill="ivory"/>
        <text y="-56" font-size="8">TUESDAY</text><text y="-45" font-size="10">15</text>
      </g>
      <path d="M4 -2L-32 -23L-43 -25L-35 -16L0 4L51 -26L59 -34L47 -31Z" :fill="accent" stroke="#555" stroke-width=".8"/>
      <path d="M-6 -15L26 66" stroke="#dc6237" stroke-width="1.5"/>
      <circle r="4" :fill="metal" stroke="#555"/>
    </g>
  </svg>
</template>

<style scoped>
.watch {
  display: block;
  width: 100%;
  height: 100%;
  text-anchor: middle;
  filter: drop-shadow(5px 9px 7px #12201e38);
}
</style>
