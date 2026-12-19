import type { CSSProperties } from 'react'
import './hero-rack.css'

// Fixed slot clips and lips retain the seated outline; bodies extend 32 units below it.
// Hover nests inside the original lift/float so transforms never compete.
export default function HeroRack() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="67 97 266 196" width="532" height="392" role="img" aria-labelledby="hr-title" className="hero-rack">
      <title id="hr-title">Line drawing of a desk letter rack holding twelve envelopes, with one envelope lifted out of its slot and highlighted.</title>
      <defs>
        <clipPath id="hr-rear-slot" clipPathUnits="userSpaceOnUse">
          <polygon points="0,0 400,0 400,280.625 0,80.625" />
        </clipPath>
        <clipPath id="hr-slot-0" clipPathUnits="userSpaceOnUse">
          <path d="M0 -100L400 -100L400 167.45L183.1 167.45L182.94 167.86L182.49 168.2L182.21 168.33L181.53 168.56L180.72 168.64L179.91 168.56L179.23 168.33L149.63 153.54L149.17 153.19L149.01 152.79L0 152.79Z" />
        </clipPath>
        <clipPath id="hr-slot-2" clipPathUnits="userSpaceOnUse">
          <path d="M0 -100L400 -100L400 208.18L264.56 208.18L264.4 208.58L263.95 208.93L263.67 209.06L262.99 209.29L262.18 209.37L261.37 209.29L260.69 209.06L231.09 194.26L230.63 193.92L230.47 193.52L0 193.52Z" />
        </clipPath>
        <clipPath id="hr-slot-3" clipPathUnits="userSpaceOnUse">
          <path d="M0 -100L400 -100L400 228.55L305.29 228.55L305.13 228.95L304.67 229.29L304.4 229.43L303.72 229.66L302.91 229.74L302.1 229.66L301.42 229.43L271.82 214.63L271.36 214.29L271.2 213.88L0 213.88Z" />
        </clipPath>
        <clipPath id="hr-slot-4" clipPathUnits="userSpaceOnUse">
          <path d="M0 -100L400 -100L400 181.03L155.95 181.03L155.79 181.43L155.33 181.77L155.06 181.91L154.38 182.14L153.57 182.22L152.76 182.14L152.08 181.91L122.48 167.11L122.02 166.77L121.86 166.37L0 166.37Z" />
        </clipPath>
        <clipPath id="hr-slot-5" clipPathUnits="userSpaceOnUse">
          <path d="M0 -100L400 -100L400 201.39L196.68 201.39L196.52 201.8L196.06 202.14L195.79 202.28L195.11 202.5L194.3 202.58L193.49 202.5L192.8 202.28L163.21 187.48L162.75 187.13L162.59 186.73L0 186.73Z" />
        </clipPath>
        <clipPath id="hr-slot-6" clipPathUnits="userSpaceOnUse">
          <path d="M0 -100L400 -100L400 221.76L237.41 221.76L237.25 222.16L236.79 222.5L236.52 222.64L235.84 222.87L235.03 222.95L234.22 222.87L233.53 222.64L203.94 207.84L203.48 207.5L203.32 207.09L0 207.09Z" />
        </clipPath>
        <clipPath id="hr-slot-7" clipPathUnits="userSpaceOnUse">
          <path d="M0 -100L400 -100L400 242.12L278.14 242.12L277.98 242.53L277.52 242.87L277.25 243L276.56 243.23L275.76 243.31L274.95 243.23L274.26 243L244.67 228.21L244.21 227.86L244.05 227.46L0 227.46Z" />
        </clipPath>
        <clipPath id="hr-slot-8" clipPathUnits="userSpaceOnUse">
          <path d="M0 -100L400 -100L400 194.6L128.8 194.6L128.64 195.01L128.18 195.35L127.91 195.49L127.22 195.72L126.42 195.8L125.61 195.72L124.92 195.49L95.33 180.69L94.87 180.35L94.71 179.94L0 179.94Z" />
        </clipPath>
        <clipPath id="hr-slot-9" clipPathUnits="userSpaceOnUse">
          <path d="M0 -100L400 -100L400 214.97L169.53 214.97L169.37 215.37L168.91 215.72L168.64 215.85L167.95 216.08L167.14 216.16L166.34 216.08L165.65 215.85L136.05 201.05L135.6 200.71L135.44 200.31L0 200.31Z" />
        </clipPath>
        <clipPath id="hr-slot-10" clipPathUnits="userSpaceOnUse">
          <path d="M0 -100L400 -100L400 235.33L210.26 235.33L210.1 235.74L209.64 236.08L209.37 236.22L208.68 236.45L207.87 236.53L207.07 236.45L206.38 236.22L176.78 221.42L176.33 221.08L176.17 220.67L0 220.67Z" />
        </clipPath>
        <clipPath id="hr-slot-11" clipPathUnits="userSpaceOnUse">
          <path d="M0 -100L400 -100L400 255.7L250.99 255.7L250.83 256.1L250.37 256.45L250.1 256.58L249.41 256.81L248.6 256.89L247.8 256.81L247.11 256.58L217.51 241.78L217.06 241.44L216.9 241.04L0 241.04Z" />
        </clipPath>
      </defs>
      <g>
        <g>
          <path pathLength="1" className="sil" d="M71.72 182.52L72.6 180.32L75.1 178.45L148.41 141.79L152.15 140.54L156.56 140.1L160.96 140.54L164.7 141.79L324.9 221.89L327.4 223.76L328.28 225.97L328.28 245.92L327.4 248.12L324.9 249.99L251.59 286.65L247.85 287.9L243.44 288.34L239.04 287.9L235.3 286.65L75.1 206.55L72.6 204.68L71.72 202.47Z" />
          <path pathLength="1" className="nf lo" d="M324.44 225.97L323.85 227.44L322.19 228.68L248.88 265.34L246.38 266.17L243.44 266.46L240.51 266.17L238.01 265.34L77.81 185.24L76.15 183.99L75.56 182.52" />
        </g>
        <path pathLength="1" d="M310.11 232.69L308.73 233.14L307.12 233.3L305.5 233.14L304.13 232.69L143.11 152.18L142.2 151.49L141.88 150.68L142.2 149.88L143.11 149.19L144.2 148.65L145.57 148.19L147.19 148.03L148.8 148.19L150.17 148.65L311.19 229.16L312.11 229.84L312.43 230.65L312.11 231.46L311.19 232.14Z" className="nf lo" />
        <g className="envelope" style={{ '--slot': '0' } as CSSProperties} clipPath="url(#hr-slot-0)">
          <g className="hover-lift">
            <path pathLength="1" className="sil" d="M149.01 102.91L149.17 102.5L149.63 102.16L149.9 102.02L150.59 101.79L151.4 101.71L152.2 101.79L152.89 102.02L182.49 116.82L182.94 117.16L183.1 117.57L183.1 199.45L182.94 199.86L182.49 200.2L182.21 200.33L181.53 200.56L180.72 200.64L179.91 200.56L179.23 200.33L149.63 185.54L149.17 185.19L149.01 184.79Z" />
            <path pathLength="1" className="nf lo" d="M182.14 117.57L182.06 117.79L181.81 117.98L181.54 118.11L181.16 118.24L180.72 118.28L180.28 118.24L179.91 118.11L150.31 103.31L150.06 103.13L149.97 102.91" />
            <path pathLength="1" className="nf lo" d="M150.31 105.99L164.43 126.02M164.43 126.02L178.55 120.11" />
          </g>
        </g>
        <path pathLength="1" className="nf sil slot-lip" style={{ '--slot': '0', '--draw-delay': 'calc(.48s + var(--slot)*.065s)' } as CSSProperties} d="M183.1 167.45L182.94 167.86L182.49 168.2L182.21 168.33L181.53 168.56L180.72 168.64L179.91 168.56L179.23 168.33L149.63 153.54L149.17 153.19L149.01 152.79" />
        <g className="envelope" style={{ '--slot': '1' } as CSSProperties} clipPath="url(#hr-rear-slot)">
          <g className="lift">
            <g className="float">
              <g className="hover-lift">
                <path pathLength="1" className="sil hi" d="M189.74 103.32L189.9 102.91L190.36 102.57L190.63 102.43L191.32 102.21L192.13 102.13L192.93 102.21L193.62 102.43L223.22 117.23L223.67 117.58L223.83 117.98L223.83 219.82L223.67 220.22L223.22 220.56L222.94 220.7L222.26 220.93L221.45 221.01L220.64 220.93L219.96 220.7L190.36 205.9L189.9 205.56L189.74 205.15Z" />
                <path pathLength="1" className="nf lo" d="M222.87 117.98L222.79 118.2L222.54 118.39L222.27 118.52L221.89 118.65L221.45 118.69L221.01 118.65L220.64 118.52L191.04 103.72L190.79 103.54L190.7 103.32" />
                <path pathLength="1" className="nf lo" d="M191.04 106.4L205.16 126.43M205.16 126.43L219.28 120.52" />
              </g>
            </g>
          </g>
        </g>
        <g className="envelope" style={{ '--slot': '2' } as CSSProperties} clipPath="url(#hr-slot-2)">
          <g className="hover-lift">
            <path pathLength="1" className="sil" d="M230.47 148.62L230.63 148.22L231.09 147.88L231.36 147.74L232.05 147.51L232.86 147.43L233.66 147.51L234.35 147.74L263.95 162.54L264.4 162.88L264.56 163.29L264.56 240.18L264.4 240.58L263.95 240.93L263.67 241.06L262.99 241.29L262.18 241.37L261.37 241.29L260.69 241.06L231.09 226.26L230.63 225.92L230.47 225.52Z" />
            <path pathLength="1" className="nf lo" d="M263.6 163.29L263.52 163.51L263.27 163.69L262.99 163.83L262.62 163.95L262.18 164L261.74 163.95L261.37 163.83L231.77 149.03L231.52 148.84L231.43 148.62" />
            <path pathLength="1" className="nf lo" d="M231.77 151.7L245.89 171.14M245.89 171.14L260.01 165.82" />
          </g>
        </g>
        <path pathLength="1" className="nf sil slot-lip" style={{ '--slot': '2', '--draw-delay': 'calc(.48s + var(--slot)*.065s)' } as CSSProperties} d="M264.56 208.18L264.4 208.58L263.95 208.93L263.67 209.06L262.99 209.29L262.18 209.37L261.37 209.29L260.69 209.06L231.09 194.26L230.63 193.92L230.47 193.52" />
        <g className="envelope" style={{ '--slot': '3' } as CSSProperties} clipPath="url(#hr-slot-3)">
          <g className="hover-lift">
            <path pathLength="1" className="sil" d="M271.2 157.35L271.36 156.94L271.82 156.6L272.09 156.47L272.78 156.24L273.58 156.16L274.39 156.24L275.08 156.47L304.67 171.26L305.13 171.61L305.29 172.01L305.29 260.55L305.13 260.95L304.67 261.29L304.4 261.43L303.72 261.66L302.91 261.74L302.1 261.66L301.42 261.43L271.82 246.63L271.36 246.29L271.2 245.88Z" />
            <path pathLength="1" className="nf lo" d="M304.33 172.01L304.25 172.23L304 172.42L303.72 172.55L303.35 172.68L302.91 172.72L302.47 172.68L302.09 172.55L272.5 157.76L272.25 157.57L272.16 157.35" />
            <path pathLength="1" className="nf lo" d="M272.5 160.43L286.62 180.46M286.62 180.46L300.74 174.55" />
          </g>
        </g>
        <path pathLength="1" className="nf sil slot-lip" style={{ '--slot': '3', '--draw-delay': 'calc(.48s + var(--slot)*.065s)' } as CSSProperties} d="M305.29 228.55L305.13 228.95L304.67 229.29L304.4 229.43L303.72 229.66L302.91 229.74L302.1 229.66L301.42 229.43L271.82 214.63L271.36 214.29L271.2 213.88" />
        <path pathLength="1" d="M312.43 230.65L312.11 231.46L311.19 232.14L310.11 232.69L308.73 233.14L307.12 233.3L305.5 233.14L304.13 232.69L143.11 152.18L142.2 151.49L141.88 150.68" className="nf" />
        <path pathLength="1" d="M282.95 246.26L281.58 246.72L279.97 246.88L278.35 246.72L276.98 246.26L115.96 165.75L115.05 165.07L114.72 164.26L115.05 163.45L115.96 162.77L117.05 162.22L118.42 161.77L120.03 161.61L121.65 161.77L123.02 162.22L284.04 242.73L284.95 243.42L285.28 244.23L284.95 245.03L284.04 245.72Z" className="nf lo" />
        <g className="envelope" style={{ '--slot': '4' } as CSSProperties} clipPath="url(#hr-slot-4)">
          <g className="hover-lift">
            <path pathLength="1" className="sil" d="M121.86 126.46L122.02 126.05L122.48 125.71L122.75 125.58L123.44 125.35L124.24 125.27L125.05 125.35L125.74 125.58L155.33 140.37L155.79 140.72L155.95 141.12L155.95 213.03L155.79 213.43L155.33 213.77L155.06 213.91L154.38 214.14L153.57 214.22L152.76 214.14L152.08 213.91L122.48 199.11L122.02 198.77L121.86 198.37Z" />
            <path pathLength="1" className="nf lo" d="M154.99 141.12L154.9 141.34L154.65 141.53L154.38 141.66L154.01 141.79L153.57 141.83L153.13 141.79L152.75 141.66L123.16 126.87L122.91 126.68L122.82 126.46" />
            <path pathLength="1" className="nf lo" d="M123.16 129.54L137.28 147.37M137.28 147.37L151.4 143.66" />
          </g>
        </g>
        <path pathLength="1" className="nf sil slot-lip" style={{ '--slot': '4', '--draw-delay': 'calc(.48s + var(--slot)*.065s)' } as CSSProperties} d="M155.95 181.03L155.79 181.43L155.33 181.77L155.06 181.91L154.38 182.14L153.57 182.22L152.76 182.14L152.08 181.91L122.48 167.11L122.02 166.77L121.86 166.37" />
        <g className="envelope" style={{ '--slot': '5' } as CSSProperties} clipPath="url(#hr-slot-5)">
          <g className="hover-lift">
            <path pathLength="1" className="sil" d="M162.59 135.18L162.75 134.78L163.21 134.44L163.48 134.3L164.16 134.07L164.97 133.99L165.78 134.07L166.47 134.3L196.06 149.1L196.52 149.44L196.68 149.85L196.68 233.39L196.52 233.8L196.06 234.14L195.79 234.28L195.11 234.5L194.3 234.58L193.49 234.5L192.8 234.28L163.21 219.48L162.75 219.13L162.59 218.73Z" />
            <path pathLength="1" className="nf lo" d="M195.72 149.85L195.63 150.07L195.38 150.25L195.11 150.39L194.74 150.51L194.3 150.56L193.86 150.51L193.48 150.39L163.89 135.59L163.64 135.4L163.55 135.18" />
            <path pathLength="1" className="nf lo" d="M163.89 138.27L178.01 158.3M178.01 158.3L192.13 152.39" />
          </g>
        </g>
        <path pathLength="1" className="nf sil slot-lip" style={{ '--slot': '5', '--draw-delay': 'calc(.48s + var(--slot)*.065s)' } as CSSProperties} d="M196.68 201.39L196.52 201.8L196.06 202.14L195.79 202.28L195.11 202.5L194.3 202.58L193.49 202.5L192.8 202.28L163.21 187.48L162.75 187.13L162.59 186.73" />
        <g className="envelope" style={{ '--slot': '6' } as CSSProperties} clipPath="url(#hr-slot-6)">
          <g className="hover-lift">
            <path pathLength="1" className="sil" d="M203.32 170.51L203.48 170.11L203.94 169.77L204.21 169.63L204.89 169.4L205.7 169.32L206.51 169.4L207.2 169.63L236.79 184.43L237.25 184.77L237.41 185.18L237.41 253.76L237.25 254.16L236.79 254.5L236.52 254.64L235.84 254.87L235.03 254.95L234.22 254.87L233.53 254.64L203.94 239.84L203.48 239.5L203.32 239.09Z" />
            <path pathLength="1" className="nf lo" d="M236.45 185.18L236.36 185.4L236.11 185.58L235.84 185.72L235.47 185.84L235.03 185.89L234.59 185.84L234.21 185.72L204.62 170.92L204.37 170.73L204.28 170.51" />
            <path pathLength="1" className="nf lo" d="M204.62 173.6L218.74 190.37M218.74 190.37L232.86 187.71" />
          </g>
        </g>
        <path pathLength="1" className="nf sil slot-lip" style={{ '--slot': '6', '--draw-delay': 'calc(.48s + var(--slot)*.065s)' } as CSSProperties} d="M237.41 221.76L237.25 222.16L236.79 222.5L236.52 222.64L235.84 222.87L235.03 222.95L234.22 222.87L233.53 222.64L203.94 207.84L203.48 207.5L203.32 207.09" />
        <g className="envelope" style={{ '--slot': '7' } as CSSProperties} clipPath="url(#hr-slot-7)">
          <g className="hover-lift">
            <path pathLength="1" className="sil" d="M244.05 180.9L244.21 180.5L244.67 180.16L244.94 180.02L245.62 179.79L246.43 179.71L247.24 179.79L247.92 180.02L277.52 194.82L277.98 195.16L278.14 195.56L278.14 274.12L277.98 274.53L277.52 274.87L277.25 275.0L276.56 275.23L275.76 275.31L274.95 275.23L274.26 275.0L244.67 260.21L244.21 259.86L244.05 259.46Z" />
            <path pathLength="1" className="nf lo" d="M277.18 195.56L277.09 195.78L276.84 195.97L276.57 196.11L276.2 196.23L275.76 196.28L275.32 196.23L274.94 196.11L245.35 181.31L245.1 181.12L245.01 180.9" />
            <path pathLength="1" className="nf lo" d="M245.35 183.98L259.46 203.95M259.46 203.95L273.58 198.1" />
          </g>
        </g>
        <path pathLength="1" className="nf sil slot-lip" style={{ '--slot': '7', '--draw-delay': 'calc(.48s + var(--slot)*.065s)' } as CSSProperties} d="M278.14 242.12L277.98 242.53L277.52 242.87L277.25 243L276.56 243.23L275.76 243.31L274.95 243.23L274.26 243L244.67 228.21L244.21 227.86L244.05 227.46" />
        <path pathLength="1" d="M285.28 244.23L284.95 245.03L284.04 245.72L282.95 246.26L281.58 246.72L279.97 246.88L278.35 246.72L276.98 246.26L115.96 165.75L115.05 165.07L114.72 164.26" className="nf" />
        <path pathLength="1" d="M255.8 259.84L254.43 260.3L252.81 260.46L251.2 260.3L249.83 259.84L88.81 179.33L87.89 178.65L87.57 177.84L87.89 177.03L88.81 176.34L89.89 175.8L91.27 175.34L92.88 175.18L94.5 175.34L95.87 175.8L256.89 256.31L257.8 256.99L258.12 257.8L257.8 258.61L256.89 259.3Z" className="nf lo" />
        <g className="envelope" style={{ '--slot': '8' } as CSSProperties} clipPath="url(#hr-slot-8)">
          <g className="hover-lift">
            <path pathLength="1" className="sil" d="M94.71 150.01L94.87 149.61L95.33 149.27L95.6 149.13L96.28 148.9L97.09 148.82L97.9 148.9L98.58 149.13L128.18 163.93L128.64 164.27L128.8 164.67L128.8 226.6L128.64 227.01L128.18 227.35L127.91 227.49L127.22 227.72L126.42 227.8L125.61 227.72L124.92 227.49L95.33 212.69L94.87 212.35L94.71 211.94Z" />
            <path pathLength="1" className="nf lo" d="M127.84 164.67L127.75 164.89L127.5 165.08L127.23 165.22L126.86 165.34L126.42 165.39L125.97 165.34L125.6 165.22L96 150.42L95.75 150.23L95.67 150.01" />
            <path pathLength="1" className="nf lo" d="M96 153.09L110.12 167.74M110.12 167.74L124.24 167.21" />
          </g>
        </g>
        <path pathLength="1" className="nf sil slot-lip" style={{ '--slot': '8', '--draw-delay': 'calc(.48s + var(--slot)*.065s)' } as CSSProperties} d="M128.8 194.6L128.64 195.01L128.18 195.35L127.91 195.49L127.22 195.72L126.42 195.8L125.61 195.72L124.92 195.49L95.33 180.69L94.87 180.35L94.71 179.94" />
        <g className="envelope" style={{ '--slot': '9' } as CSSProperties} clipPath="url(#hr-slot-9)">
          <g className="hover-lift">
            <path pathLength="1" className="sil" d="M135.44 162.06L135.6 161.66L136.05 161.32L136.33 161.18L137.01 160.95L137.82 160.87L138.63 160.95L139.31 161.18L168.91 175.98L169.37 176.32L169.53 176.73L169.53 246.97L169.37 247.37L168.91 247.72L168.64 247.85L167.95 248.08L167.14 248.16L166.34 248.08L165.65 247.85L136.05 233.05L135.6 232.71L135.44 232.31Z" />
            <path pathLength="1" className="nf lo" d="M168.57 176.73L168.48 176.95L168.23 177.13L167.96 177.27L167.59 177.39L167.14 177.44L166.7 177.39L166.33 177.27L136.73 162.47L136.48 162.28L136.4 162.06" />
            <path pathLength="1" className="nf lo" d="M136.73 165.14L150.85 182.45M150.85 182.45L164.97 179.26" />
          </g>
        </g>
        <path pathLength="1" className="nf sil slot-lip" style={{ '--slot': '9', '--draw-delay': 'calc(.48s + var(--slot)*.065s)' } as CSSProperties} d="M169.53 214.97L169.37 215.37L168.91 215.72L168.64 215.85L167.95 216.08L167.14 216.16L166.34 216.08L165.65 215.85L136.05 201.05L135.6 200.71L135.44 200.31" />
        <g className="envelope" style={{ '--slot': '10' } as CSSProperties} clipPath="url(#hr-slot-10)">
          <g className="hover-lift">
            <path pathLength="1" className="sil" d="M176.17 177.44L176.33 177.04L176.78 176.69L177.06 176.56L177.74 176.33L178.55 176.25L179.36 176.33L180.04 176.56L209.64 191.36L210.1 191.7L210.26 192.1L210.26 267.33L210.1 267.74L209.64 268.08L209.37 268.22L208.68 268.45L207.87 268.53L207.07 268.45L206.38 268.22L176.78 253.42L176.33 253.08L176.17 252.67Z" />
            <path pathLength="1" className="nf lo" d="M209.3 192.1L209.21 192.32L208.96 192.51L208.69 192.64L208.32 192.77L207.87 192.81L207.43 192.77L207.06 192.64L177.46 177.85L177.21 177.66L177.13 177.44" />
            <path pathLength="1" className="nf lo" d="M177.46 180.52L191.58 199.42M191.58 199.42L205.7 194.64" />
          </g>
        </g>
        <path pathLength="1" className="nf sil slot-lip" style={{ '--slot': '10', '--draw-delay': 'calc(.48s + var(--slot)*.065s)' } as CSSProperties} d="M210.26 235.33L210.1 235.74L209.64 236.08L209.37 236.22L208.68 236.45L207.87 236.53L207.07 236.45L206.38 236.22L176.78 221.42L176.33 221.08L176.17 220.67" />
        <g className="envelope" style={{ '--slot': '11' } as CSSProperties} clipPath="url(#hr-slot-11)">
          <g className="hover-lift">
            <path pathLength="1" className="sil" d="M216.9 207.78L217.06 207.38L217.51 207.03L217.79 206.9L218.47 206.67L219.28 206.59L220.09 206.67L220.77 206.9L250.37 221.7L250.83 222.04L250.99 222.44L250.99 287.7L250.83 288.1L250.37 288.45L250.1 288.58L249.41 288.81L248.6 288.89L247.8 288.81L247.11 288.58L217.51 273.78L217.06 273.44L216.9 273.04Z" />
            <path pathLength="1" className="nf lo" d="M250.03 222.44L249.94 222.66L249.69 222.85L249.42 222.99L249.04 223.11L248.6 223.15L248.16 223.11L247.79 222.99L218.19 208.19L217.94 208L217.86 207.78" />
            <path pathLength="1" className="nf lo" d="M218.19 210.86L232.31 226.57M232.31 226.57L246.43 224.98" />
          </g>
        </g>
        <path pathLength="1" className="nf sil slot-lip" style={{ '--slot': '11', '--draw-delay': 'calc(.48s + var(--slot)*.065s)' } as CSSProperties} d="M250.99 255.7L250.83 256.1L250.37 256.45L250.1 256.58L249.41 256.81L248.6 256.89L247.8 256.81L247.11 256.58L217.51 241.78L217.06 241.44L216.9 241.04" />
        <path pathLength="1" d="M258.12 257.8L257.8 258.61L256.89 259.3L255.8 259.84L254.43 260.3L252.81 260.46L251.2 260.3L249.83 259.84L88.81 179.33L87.89 178.65L87.57 177.84" className="nf" />
      </g>
    </svg>
  )
}
