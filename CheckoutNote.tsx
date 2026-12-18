import { ArrowDownRight } from "lucide-react";

export function CheckoutNote() {
  return (
    <a className="note" href="#checkout">
      <div className="note-head">
        <span>SauceDemo / Checkout</span>
        <span>Playwright</span>
      </div>
      <svg
        aria-hidden="true"
        viewBox="0 0 440 303"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <g stroke="none" fill="currentColor">
          <text x="14" y="48" fontSize="37" fontWeight="660">
            Why did check 47 fail?
          </text>
        </g>
        <path d="M17 58Q130 51 194 57M55 61L139 58" stroke="#178278" />
        <g transform="translate(11 90) rotate(-1 80 72)">
          <path d="M-2 3Q84 -1 169 1L170 138Q86 136 0 139L1 0M0 35L169 34" />
          <path
            d="M19 49L152 48L152 62L18 63ZM18 73L153 72L152 85L18 86Z"
            opacity=".55"
          />
          <path d="M61 101L152 100L154 127L61 128Z" fill="#dee5e2" />
          <g stroke="none" fill="currentColor" fontSize="22">
            <text x="14" y="25">
              Your Information
            </text>
            <text x="71" y="121">
              Continue
            </text>
          </g>
        </g>
        <g transform="translate(255 87) rotate(1 80 72)">
          <path d="M0 4L168 1Q166 66 169 138L1 137L0 1M1 35Q59 37 167 34" />
          <path d="M14 54Q56 52 93 54M15 64L70 64" opacity=".5" />
          <path d="M82 101L153 100L153 127L83 128Z" fill="#a8ebd0" />
          <g stroke="none" fill="currentColor" fontSize="22">
            <text x="14" y="26">
              Overview
            </text>
            <text x="14" y="89">
              Total
            </text>
            <text x="94" y="89">
              $32.39
            </text>
            <text x="92" y="121">
              Finish
            </text>
          </g>
          <path
            d="M147 95C93 87 56 105 76 125S169 136 165 111Q160 91 118 91"
            stroke="#126d61"
            strokeWidth="2.7"
          />
        </g>
        <path d="M193 161Q213 146 242 158L231 146M242 158L227 164" />
        <g stroke="#126d61" strokeWidth="2.7">
          <path d="M290 264Q368 265 374 230L361 240M374 230L380 244" />
        </g>
        <text
          fontSize="27"
          fontWeight="620"
          stroke="none"
          fill="#11665b"
          x="21"
          y="275"
        >
          Wait for this button first.
        </text>
      </svg>
      <div className="note-link">
        Read the investigation <ArrowDownRight size={17} />
      </div>
    </a>
  );
}
