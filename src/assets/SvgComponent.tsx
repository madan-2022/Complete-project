import * as React from "react"
import Svg, { Image } from "react-native-svg"

function SvgComponent(props) {
  return (
    <Svg
      xmlns="http://www.w3.org/2000/svg"
      xmlnsXlink="http://www.w3.org/1999/xlink"
      width={36}
      height={24}
      viewBox="0 0 36 24"
      {...props}
    >
      <Image
        xlinkHref="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACQAAAAYCAYAAACSuF9OAAAAAXNSR0IArs4c6QAAA1lJREFUSEvdlkFu20YUhr9HBUUXbaOcoMoJIp+gVmQZ6KqUgKxtnSDWCWyfoM4JrK5bSOyqgC1Vyglkn8DKCcJsjWpe+0YchqHFWHGyCEpAC2qGMx/f+/9/KHxll3xlPPz/gcYx9e8iDgWeoTSyDlyjzPcSkvs68sUqZCDfC2ciHIRNBZZKDgXKcqWc7icMq8C+CNBfMY1vImYCdaf8KcIvoixFaf0DzcjGlDlCwwM6ztoJg01Qnw2UwyiI0l0JR1alyPG0lbC0TSddX7mXkeOJizgCjqugPJCV+wd4ScQh0FDlyin9/YSr+3o+6TGOYFccOwYw7XGjyvXemDg8O4tpuIgbB4POiLMA6BytTsK8uIcHskUMBHitVmqh0R6xex/MZcyutQNHv50wvHhBs7ZiEe6Lz0+6LCJIn49p2f9/257KMtznupvExBIxBgbtEWf3QZQ2GZpe2iOe+NZka60cO+XqTrp8MPeyx1EEv946nv6ctdbWkMseJxEct0efnkn21sCb0J6PrRUATEethDS0cQX9/dF718m053Vz7hyDTvK+QibWR9Ao97hYoWkPtbIra/GKtd2cZI4qXZvGRNh1cNoZcZK3bBZT14hFlhdDHEsVYhGaolw9H7NT1UYDEkgVrjOgH7N1Xt8BEh6r0mQ9N83Gf7oDZANWPhXOVXIh24LJqsZ8//dqp016LFGutmzZB9KoMoB32UVMs7YOr3RVo9/5427JN1Ups2/InDS0vyzUQhYdBANc9DiswXkxr3yVS8HWCmG2jduC7UPZw1uXhZoBLUR4F+LEosYKUJaEuczbr0y6DZDPky4zFZq3jh2z77TH20x7Pm/syl76JuTTNOaYiJNNeSVm3SL5tiBhntdfxEwVbpXWo4hDi5Fi27IM8q11cOBh4LRdcFfuMnOKKq/2xv6MedCVQ63T3j4xYjtMLYUzfS6sag5SszrKq3bFfpZD+t+xMWyP6D+IJnvIoFbCSfHzwzIKoQ7+ZzmVqmNgx0zVXhI0kGko5MOD2bIEji1CRKmrkPpsq5Fs417JzzJlaRooniuByr4GvoX6prEHk1c8GE57E9mxzfGxLz7w3iE8Rmna6a/Kb5+js23B8w+0ggYs3p/lPV9H/dxFzLcp+bYbV837F7vcoihqcq4XAAAAAElFTkSuQmCC"
        width={36}
        height={24}
      />
    </Svg>
  )
}

export default SvgComponent
