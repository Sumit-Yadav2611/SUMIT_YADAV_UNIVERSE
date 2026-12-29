// The two clipping paths are in the original square photo's coordinate system.
// The hair extends above the disk, while the shoulders follow its lower edge.
export function Portrait() {
  return (
    <svg viewBox="-32 -28 564 564" className="portrait" role="img" aria-labelledby="portrait-name">
      <title id="portrait-name">Sumit Yadav</title>
      <defs>
        <linearGradient id="blue" x1=".04" x2=".88" y2="1">
          <stop stopColor="#50c7ff" />
          <stop offset=".44" stopColor="#3f69f4" />
          <stop offset="1" stopColor="#8e4bf9" />
        </linearGradient>
        <linearGradient id="orbit" x2="1" y2=".3">
          <stop stopColor="#52ccff" />
          <stop offset=".45" stopColor="#82a6ff" />
          <stop offset="1" stopColor="#b187ff" />
        </linearGradient>
        <path id="spark" d="M0-13Q1-1 11 0 1 1 0 13-1 1-11 0-1-1 0-13" />
        <pattern id="grid" width="29" height="29" patternUnits="userSpaceOnUse">
          <path d="M0 29V0H29" fill="none" stroke="#fff" strokeOpacity=".17" />
        </pattern>
        <clipPath id="frame">
          <path d="M58 0H442V256a192 192 0 0 1-384 0Z" />
        </clipPath>
        <clipPath id="silhouette">
          <path d="M92 1280C99 1119 135 1031 154 922Q159 865 184 840C215 804 325 762 389 721Q400 692 428 676Q438 650 460 630L471 600Q448 571 438 533L432 498Q405 499 397 463C395 449 379 421 384 387Q388 355 414 358L414 317C403 297 383 273 388 243C391 204 388 179 421 141Q432 122 449 115C466 101 479 76 510 72Q539 70 545 75C575 65 607 54 641 69Q672 77 693 91C742 106 761 144 795 174Q817 199 808 248C802 280 790 303 783 340L783 389Q786 459 770 511Q754 548 751 581Q763 596 771 612Q849 644 954 659C1023 667 1074 690 1102 736C1167 836 1189 981 1280 1131V1280Z" />
        </clipPath>
      </defs>

      <g fill="none" stroke="url(#orbit)">
        <circle cx="250" cy="256" r="260" opacity=".27" />
        <circle cx="250" cy="256" r="235" opacity=".58" strokeDasharray="2 7" className="rotation" />
        <circle cx="250" cy="256" r="203" opacity=".68" />
        <ellipse cx="250" cy="256" rx="298" ry="108" transform="rotate(-24 250 256)" opacity=".75" />
        <circle cx="250" cy="256" r="192" strokeWidth="3" fill="url(#blue)" />
      </g>
      <circle cx="250" cy="256" r="192" fill="url(#grid)" />
      <g clipPath="url(#frame)">
        <g transform="translate(28 -13) scale(.365)" clipPath="url(#silhouette)">
          <image href="/profile-photo.jpg" width="1280" height="1280" style={{filter:"grayscale(1) contrast(1.09)"}} />
        </g>
      </g>
      <g transform="rotate(-24 250 256)" className="swoop">
        <path d="M-48 256a298 108 0 0 0 596 0" fill="none" stroke="url(#orbit)" strokeWidth="1.6" />
      </g>
      <g className="rotation">
        <circle cx="15" cy="256" r="4" fill="#5ee6ff" />
        <circle cx="485" cy="256" r="5" fill="#c9a0ff" />
      </g>
      <g className="rotation reverse" fill="currentColor">
        <circle cx="250" cy="-4" r="4.5" />
        <circle cx="250" cy="516" r="4.5" />
      </g>
      <g className="glints" fill="currentColor">
        <use href="#spark" x="391" y="44" />
        <use href="#spark" x="38" y="371" />
        <use href="#spark" x="473" y="339" />
      </g>
    </svg>
  );
}
