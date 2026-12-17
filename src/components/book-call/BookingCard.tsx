"use client";

import Counter from "@/components/ui/counter";
import { Signature } from "@/components/ui/signature";
import { emailError as checkEmail, nameError as checkName } from "./validate";
import { Fragment, memo, useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");

const BOOKING_SVG = `<svg class="if-calendar-booking" xmlns="http://www.w3.org/2000/svg" width="560" height="394" viewBox="80 30 560 394" fill="none" stroke="#d6d6d9" role="img" aria-labelledby="if-calendar-booking-t" aria-describedby="if-calendar-booking-d">
<title id="if-calendar-booking-t">Calendar booking</title>
<desc id="if-calendar-booking-d">A booking card with six time slots for Thursday. A cursor cancels the booking, then clicks 10:30 again: the slot turns teal with a tick and a Booked chip replaces Pick a time.</desc>
<style>@scope (svg.if-calendar-booking) {
:scope{--_ground:#ffffff;--_ink:#2a2a2a;--_accent:#1daf9c;--_if-surface:#f7f7f8;--_if-raised:#ffffff;--_if-line:#d6d6d9;--_if-muted:#9a9aa0;--_if-bar:#e6e6e8;--_if-accent-fill:#e4fbf8;--_if-accent-mid:#84ebdd;--_if-cursor:#ffffff;--_if-cursor-edge:#2a2a2a;--_if-shadow:#2a2a2a}
@media (prefers-color-scheme: dark){:scope{--_ground:#101112;--_ink:#dadadc;--_accent:#3fdec9;--_if-surface:#1a1b1d;--_if-raised:#1f2023;--_if-line:#34363b;--_if-muted:#7c7d84;--_if-bar:#2a2b2f;--_if-accent-fill:#0f2e2a;--_if-accent-mid:#178c7d;--_if-cursor:#e9e9ea;--_if-cursor-edge:#101112;--_if-shadow:#101112}}
:scope{--_if-accent-auto-fill:color-mix(in oklab, var(--illos-accent) 12%, var(--illos-ground, var(--_ground)));--_if-accent-auto-mid:color-mix(in oklab, var(--illos-accent) 55%, var(--illos-ground, var(--_ground)))}
:scope{stroke:none}
@keyframes if-calendar-booking_cursor{0%{transform:translate(360px,402px)}5.556%{transform:translate(360px,402px);animation-timing-function:cubic-bezier(0.77,0,0.175,1)}18.056%{transform:translate(500px,360px)}25%{transform:translate(500px,360px);animation-timing-function:cubic-bezier(0.77,0,0.175,1)}40.278%{transform:translate(424px,197px)}43.056%{transform:translate(424px,197px);animation-timing-function:cubic-bezier(0.77,0,0.175,1)}90.278%{transform:translate(360px,402px)}100%{transform:translate(360px,402px)}}
.cur-move{transform:translate(360px,402px);animation:if-calendar-booking_cursor 3.6s linear}
@keyframes if-calendar-booking_press{0%{transform:scale(1)}18.056%{transform:scale(1);animation-timing-function:cubic-bezier(0.23,1,0.32,1)}20.278%{transform:scale(0.88);animation-timing-function:cubic-bezier(0.23,1,0.32,1)}25.833%{transform:scale(1)}40.278%{transform:scale(1);animation-timing-function:cubic-bezier(0.23,1,0.32,1)}42.5%{transform:scale(0.88);animation-timing-function:cubic-bezier(0.23,1,0.32,1)}48.056%{transform:scale(1)}100%{transform:scale(1)}}
.cur-press{transform:scale(1);animation:if-calendar-booking_press 3.6s linear}
@keyframes if-calendar-booking_cancel{0%{opacity:1;transform:scale(1)}18.056%{opacity:1;transform:scale(1);animation-timing-function:cubic-bezier(0.23,1,0.32,1)}20.278%{opacity:1;transform:scale(0.97);animation-timing-function:cubic-bezier(0.23,1,0.32,1)}25%{opacity:1;transform:scale(1);animation-timing-function:cubic-bezier(0.23,1,0.32,1)}31.111%{opacity:0;transform:scale(0.92)}52.778%{opacity:0;transform:scale(0.92);animation-timing-function:cubic-bezier(0.23,1,0.32,1)}61.111%{opacity:1;transform:scale(1)}100%{opacity:1;transform:scale(1)}}
.cancel{transform-box:fill-box;transform-origin:50% 50%;opacity:1;transform:scale(1);animation:if-calendar-booking_cancel 3.6s linear}
@keyframes if-calendar-booking_slot{0%{transform:scale(1)}40.278%{transform:scale(1);animation-timing-function:cubic-bezier(0.23,1,0.32,1)}42.5%{transform:scale(0.97);animation-timing-function:cubic-bezier(0.23,1,0.32,1)}49.444%{transform:scale(1)}100%{transform:scale(1)}}
.slot{transform-box:fill-box;transform-origin:50% 50%;transform:scale(1);animation:if-calendar-booking_slot 3.6s linear}
@keyframes if-calendar-booking_on{0%{opacity:1}20.833%{opacity:1;animation-timing-function:cubic-bezier(0.23,1,0.32,1)}29.167%{opacity:0}42.5%{opacity:0;animation-timing-function:cubic-bezier(0.23,1,0.32,1)}50.833%{opacity:1}100%{opacity:1}}
.on{opacity:1;animation:if-calendar-booking_on 3.6s linear}
@keyframes if-calendar-booking_shift{0%{transform:translateX(18px)}20.833%{transform:translateX(18px);animation-timing-function:cubic-bezier(0.23,1,0.32,1)}29.167%{transform:translateX(0px)}42.5%{transform:translateX(0px);animation-timing-function:cubic-bezier(0.23,1,0.32,1)}50.833%{transform:translateX(18px)}100%{transform:translateX(18px)}}
.shift{transform:translateX(18px);animation:if-calendar-booking_shift 3.6s linear}
@keyframes if-calendar-booking_tick{0%{opacity:1}20.833%{opacity:1;animation-timing-function:cubic-bezier(0.23,1,0.32,1)}26.389%{opacity:0}29.167%{opacity:0}30%{opacity:1}100%{opacity:1}}
.tick{opacity:1;animation:if-calendar-booking_tick 3.6s linear}
@keyframes if-calendar-booking_wipe{0%{transform:scaleX(0)}27.778%{transform:scaleX(0)}28.333%{transform:scaleX(1)}45.833%{transform:scaleX(1);animation-timing-function:cubic-bezier(0.23,1,0.32,1)}55.556%{transform:scaleX(0)}100%{transform:scaleX(0)}}
.wipe{transform-box:fill-box;transform-origin:100% 50%;transform:scaleX(0);animation:if-calendar-booking_wipe 3.6s linear}
@keyframes if-calendar-booking_booked{0%{opacity:1;transform:scale(1)}21.667%{opacity:1;transform:scale(1);animation-timing-function:cubic-bezier(0.23,1,0.32,1)}27.778%{opacity:0;transform:scale(0.92)}47.222%{opacity:0;transform:scale(0.92);animation-timing-function:cubic-bezier(0.23,1,0.32,1)}56.944%{opacity:1;transform:scale(1)}100%{opacity:1;transform:scale(1)}}
.booked{transform-box:fill-box;transform-origin:50% 50%;opacity:1;transform:scale(1);animation:if-calendar-booking_booked 3.6s linear}
@keyframes if-calendar-booking_pick{0%{opacity:0;transform:translateY(10px)}23.611%{opacity:0;transform:translateY(10px);animation-timing-function:cubic-bezier(0.23,1,0.32,1)}30.556%{opacity:1;transform:translateY(0px)}42.5%{opacity:1;transform:translateY(0px);animation-timing-function:cubic-bezier(0.23,1,0.32,1)}48.056%{opacity:0;transform:translateY(-10px)}100%{opacity:0;transform:translateY(10px)}}
.pick{opacity:0;transform:translateY(10px);animation:if-calendar-booking_pick 3.6s linear}
*{animation-iteration-count:infinite!important;animation-play-state:var(--illos-play,running)!important}
@media (prefers-reduced-motion: reduce){*{animation:none!important}}
}
</style>
<path d="M138.4,34 H581.6 C626.75,34 636,43.25 636,88.4 V365.6 C636,410.75 626.75,420 581.6,420 H138.4 C93.25,420 84,410.75 84,365.6 V88.4 C84,43.25 93.25,34 138.4,34 Z" fill="var(--illos-if-raised,var(--_if-raised))" stroke="var(--illos-if-line,var(--_if-line))" stroke-width="2"/><path d="M155.2,70 H162.8 C185.38,70 190,74.62 190,97.2 V104.8 C190,127.38 185.38,132 162.8,132 H155.2 C132.62,132 128,127.38 128,104.8 V97.2 C128,74.62 132.62,70 155.2,70 Z" fill="var(--illos-if-surface,var(--_if-surface))" stroke="var(--illos-if-bar,var(--_if-bar))" stroke-width="2"/><g data-icon="Calendar01" transform="translate(139,81) scale(1.6667)" fill="none"><path d="M16 2V6M8 2V6" stroke="var(--illos-ink,var(--_ink))" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.2"/><path d="M13 4H11C7.22876 4 5.34315 4 4.17157 5.17157C3 6.34315 3 8.22876 3 12V14C3 17.7712 3 19.6569 4.17157 20.8284C5.34315 22 7.22876 22 11 22H13C16.7712 22 18.6569 22 19.8284 20.8284C21 19.6569 21 17.7712 21 14V12C21 8.22876 21 6.34315 19.8284 5.17157C18.6569 4 16.7712 4 13 4Z" stroke="var(--illos-ink,var(--_ink))" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.2"/><path d="M3 10H21" stroke="var(--illos-ink,var(--_ink))" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.2"/><path d="M10 18.5002L9.99999 13.8474C9.99999 13.6557 9.86325 13.5002 9.69458 13.5002H9M14 18.4983L15.4855 13.8923C15.4951 13.8626 15.5 13.8315 15.5 13.8002C15.5 13.6346 15.3657 13.5002 15.2 13.5002L13 13.5" stroke="var(--illos-ink,var(--_ink))" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.2"/></g><path fill="var(--illos-ink,var(--_ink))" stroke="none" d="M223.2 96l-8.7 0l0-22.6l8.3 0q2.4 0 4 0.8q1.6 0.8 2.3 2.2q0.8 1.3 0.8 3q0 1.4-0.5 2.3q-0.5 1-1.4 1.6q-0.9 0.6-1.9 0.8l0 0.3q1.1 0 2.2 0.7q1.1 0.7 1.8 1.9q0.7 1.2 0.7 2.9q0 1.7-0.8 3.1q-0.8 1.4-2.5 2.2q-1.7 0.8-4.3 0.8zm-5.3-10.1l0 7.1l4.9 0q2.4 0 3.5-0.9q1.1-0.9 1.1-2.3q0-1.1-0.6-2q-0.5-0.9-1.5-1.4q-1-0.5-2.3-0.5l-5.1 0zm0-9.5l0 6.8l4.6 0q1.1 0 2-0.4q1-0.5 1.5-1.3q0.5-0.8 0.5-1.8q0-1.4-1-2.4q-0.9-0.9-2.9-0.9zm23.9 19.9q-2.4 0-4.2-1q-1.8-1.1-2.8-3.1q-0.9-2-0.9-4.6q0-2.6 0.9-4.6q1-2 2.8-3q1.8-1.1 4.2-1.1q2.3 0 4.1 1.1q1.8 1 2.8 3q1 2 1 4.6q0 2.6-1 4.6q-1 2-2.8 3.1q-1.8 1-4.1 1zm0-2.8q1.5 0 2.5-0.8q1-0.8 1.5-2.1q0.5-1.4 0.5-3q0-1.6-0.5-3q-0.5-1.3-1.5-2.1q-1-0.8-2.5-0.8q-1.6 0-2.6 0.8q-1 0.8-1.5 2.1q-0.5 1.4-0.5 3q0 1.6 0.5 3q0.5 1.3 1.5 2.1q1 0.8 2.6 0.8zm18.7 2.8q-2.4 0-4.2-1q-1.8-1.1-2.8-3.1q-0.9-2-0.9-4.6q0-2.6 0.9-4.6q1-2 2.8-3q1.8-1.1 4.2-1.1q2.3 0 4.1 1.1q1.8 1 2.8 3q1 2 1 4.6q0 2.6-1 4.6q-1 2-2.8 3.1q-1.8 1-4.1 1zm0-2.8q1.5 0 2.5-0.8q1-0.8 1.5-2.1q0.5-1.4 0.5-3q0-1.6-0.5-3q-0.5-1.3-1.5-2.1q-1-0.8-2.5-0.8q-1.6 0-2.6 0.8q-1 0.8-1.5 2.1q-0.5 1.4-0.5 3q0 1.6 0.5 3q0.5 1.3 1.5 2.1q1 0.8 2.6 0.8zm14.9 2.5l-3.4 0l0-22.6l3.4 0l0 12.8l0.3 0l6.6-7.1l4 0l-6.8 7.3l7.3 9.6l-4.1 0l-5.7-7.6l-1.6 1.6zm27 0.4q-1.6 0-2.9-0.6q-1.3-0.6-2.1-1.8q-0.7-1.1-0.7-2.8q0-1.4 0.5-2.3q0.6-1 1.5-1.5q1-0.6 2.1-0.8q1.2-0.3 2.4-0.4q1.5-0.2 2.4-0.3q0.9-0.1 1.4-0.4q0.4-0.3 0.4-0.9l0-0.1q0-0.9-0.3-1.6q-0.4-0.6-1.1-1q-0.7-0.3-1.8-0.3q-1.1 0-1.9 0.3q-0.8 0.4-1.3 0.9q-0.5 0.5-0.7 1.1l-3.2-0.8q0.6-1.5 1.7-2.5q1.1-0.9 2.5-1.3q1.4-0.4 2.8-0.4q1.1 0 2.2 0.2q1.2 0.2 2.2 0.9q1 0.6 1.6 1.8q0.7 1.1 0.7 3l0 11.2l-3.3 0l0-2.3l-0.1 0q-0.4 0.6-1 1.3q-0.7 0.6-1.6 1q-1 0.4-2.4 0.4zm0.7-2.7q1.4 0 2.4-0.5q0.9-0.6 1.4-1.4q0.5-0.9 0.5-1.9l0-2.2q-0.1 0.2-0.6 0.4q-0.5 0.1-1.2 0.2q-0.6 0.1-1.3 0.2q-0.6 0.1-1 0.1q-0.9 0.1-1.7 0.4q-0.8 0.3-1.2 0.9q-0.5 0.5-0.5 1.4q0 0.8 0.4 1.3q0.5 0.6 1.2 0.8q0.7 0.3 1.6 0.3zm27.6 2.6q-2.4 0-4.2-1q-1.8-1.1-2.8-3.1q-0.9-2-0.9-4.6q0-2.6 0.9-4.6q1-2 2.8-3q1.8-1.1 4.2-1.1q1.3 0 2.4 0.3q1.2 0.3 2.1 1q0.9 0.6 1.6 1.6q0.6 0.9 0.9 2.1l-3.1 0.7q-0.2-0.6-0.5-1.2q-0.4-0.5-0.9-0.9q-0.5-0.4-1.1-0.6q-0.7-0.2-1.4-0.2q-1.6 0-2.6 0.8q-1 0.8-1.5 2.1q-0.5 1.4-0.5 3q0 1.6 0.5 3q0.5 1.3 1.5 2.1q1 0.8 2.6 0.8q0.8 0 1.4-0.2q0.7-0.2 1.2-0.6q0.5-0.4 0.8-1q0.4-0.5 0.5-1.2l3.2 0.7q-0.3 1.2-1 2.2q-0.6 0.9-1.5 1.6q-1 0.7-2.1 1q-1.2 0.3-2.5 0.3zm15.8 0.1q-1.6 0-2.9-0.6q-1.3-0.6-2.1-1.8q-0.7-1.1-0.7-2.8q0-1.4 0.5-2.3q0.6-1 1.5-1.5q1-0.6 2.1-0.8q1.2-0.3 2.4-0.4q1.5-0.2 2.4-0.3q0.9-0.1 1.4-0.4q0.4-0.3 0.4-0.9l0-0.1q0-0.9-0.3-1.6q-0.4-0.6-1.1-1q-0.7-0.3-1.8-0.3q-1.1 0-1.9 0.3q-0.8 0.4-1.3 0.9q-0.5 0.5-0.7 1.1l-3.2-0.8q0.6-1.5 1.7-2.5q1.1-0.9 2.5-1.3q1.4-0.4 2.8-0.4q1.1 0 2.2 0.2q1.2 0.2 2.2 0.9q1 0.6 1.6 1.8q0.7 1.1 0.7 3l0 11.2l-3.3 0l0-2.3l-0.1 0q-0.4 0.6-1 1.3q-0.7 0.6-1.6 1q-1 0.4-2.4 0.4zm0.7-2.7q1.4 0 2.4-0.5q0.9-0.6 1.4-1.4q0.5-0.9 0.5-1.9l0-2.2q-0.1 0.2-0.6 0.4q-0.5 0.1-1.2 0.2q-0.6 0.1-1.3 0.2q-0.6 0.1-1 0.1q-0.9 0.1-1.7 0.4q-0.8 0.3-1.2 0.9q-0.5 0.5-0.5 1.4q0 0.8 0.4 1.3q0.5 0.6 1.2 0.8q0.7 0.3 1.6 0.3zm12.1-20.3l3.4 0l0 22.6l-3.4 0zm7.8 0l3.4 0l0 22.6l-3.4 0z"/><text x="213" y="128" font-size="26" fill="var(--illos-if-muted,var(--_if-muted))" stroke="none">${new Intl.DateTimeFormat("en-GB",{weekday:"short",day:"numeric",month:"short"}).format(new Date()).replace(",","")}</text><g data-icon="Clock01" transform="translate(452.7,84) scale(1.4167)" fill="none"><circle cx="12" cy="12" r="10" stroke="var(--illos-if-muted,var(--_if-muted))" stroke-width="1.412"/><path d="M12 8V12L14 14" stroke="var(--illos-if-muted,var(--_if-muted))" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.412"/></g><path fill="var(--illos-if-muted,var(--_if-muted))" stroke="none" d="M506 111.8q-2 0-3.6-0.7q-1.6-0.7-2.6-2q-0.9-1.3-1-2.9l2.7 0q0.1 1 0.7 1.7q0.6 0.7 1.6 1.1q1 0.4 2.2 0.4q1.3 0 2.4-0.4q1-0.5 1.6-1.3q0.6-0.9 0.6-2q0-1.1-0.6-2q-0.6-0.9-1.7-1.3q-1.1-0.5-2.6-0.5l-1.7 0l0-2.4l1.7 0q1.2 0 2.2-0.4q0.9-0.5 1.4-1.3q0.5-0.8 0.5-1.9q0-1-0.4-1.8q-0.5-0.8-1.3-1.2q-0.9-0.4-2-0.4q-1.1 0-2 0.3q-1 0.4-1.6 1.2q-0.6 0.7-0.6 1.7l-2.6 0q0-1.6 1-2.9q0.9-1.3 2.4-2q1.6-0.7 3.4-0.7q2 0 3.4 0.8q1.4 0.8 2.2 2.1q0.8 1.3 0.8 2.8q0 1.8-1 3q-0.9 1.3-2.5 1.7l0 0.2q1.3 0.2 2.3 0.9q0.9 0.7 1.4 1.8q0.5 1 0.5 2.4q0 1.7-0.9 3.1q-0.9 1.3-2.6 2.1q-1.6 0.8-3.7 0.8zm18.9 0q-2.3 0-4-1.3q-1.7-1.3-2.5-3.7q-0.9-2.4-0.9-5.8q0-3.5 0.9-5.9q0.9-2.4 2.5-3.7q1.7-1.3 4-1.3q2.3 0 4 1.3q1.7 1.3 2.5 3.7q0.9 2.4 0.9 5.9q0 3.4-0.9 5.8q-0.8 2.4-2.5 3.7q-1.6 1.3-4 1.3zm0-2.4q1.5 0 2.6-1q1.1-1 1.7-2.9q0.5-1.9 0.5-4.5q0-2.7-0.5-4.6q-0.6-1.9-1.7-2.9q-1.1-1-2.6-1q-1.5 0-2.6 1q-1.1 1-1.6 2.9q-0.6 1.9-0.6 4.6q0 2.6 0.6 4.5q0.5 1.9 1.6 2.9q1.1 1 2.6 1zm22.3 2.1l-2.6 0l0-15.8l2.5 0l0 2.9q0.3-0.9 0.9-1.5q0.7-0.9 1.6-1.3q0.9-0.4 2-0.4q1.7 0 2.8 1q0.8 0.9 1.2 2.2q0.3-0.8 0.8-1.4q0.8-0.9 1.9-1.3q1-0.5 2.3-0.5q1.4 0 2.5 0.6q1.1 0.6 1.8 1.8q0.7 1.2 0.7 3l0 10.7l-2.6 0l0-10.6q0-1.7-0.9-2.5q-1-0.7-2.3-0.7q-1 0-1.8 0.4q-0.8 0.5-1.2 1.3q-0.4 0.8-0.4 1.8l0 10.3l-2.6 0l0-10.9q0-1.3-0.9-2.1q-0.8-0.8-2.2-0.8q-0.9 0-1.7 0.4q-0.8 0.5-1.3 1.3q-0.5 0.9-0.5 2.1zm25.4 0l-2.6 0l0-15.8l2.6 0l0 15.8zm-1.3-18.4q-0.7 0-1.2-0.5q-0.5-0.5-0.5-1.2q0-0.7 0.5-1.2q0.5-0.5 1.2-0.5q0.8 0 1.3 0.5q0.5 0.5 0.5 1.2q0 0.7-0.5 1.2q-0.5 0.5-1.3 0.5zm8.4 8.9l0 9.5l-2.6 0l0-15.8l2.5 0l0 2.9q0.7-1.5 1.7-2.2q1.3-0.9 3.1-0.9q1.6 0 2.8 0.6q1.3 0.7 1.9 2q0.7 1.3 0.7 3.3l0 10.1l-2.6 0l0-9.8q0-1.9-0.9-2.9q-1-1-2.6-1q-1.2 0-2.1 0.5q-0.9 0.5-1.4 1.4q-0.5 1-0.5 2.3z"/><rect data-pill="" x="128" y="160" width="144" height="62" rx="15" fill="var(--illos-if-raised,var(--_if-raised))" stroke="var(--illos-if-line,var(--_if-line))" stroke-width="2"/><path fill="var(--illos-ink,var(--_ink))" stroke="none" d="M178.8 200.8q-1.7 0-3-0.7q-1.3-0.7-2.1-1.9q-0.9-1.1-1.1-2.7l2.9 0q0.3 1.2 1.1 2q0.9 0.7 2.2 0.7q1.4 0 2.4-0.8q1-0.8 1.5-2.3q0.5-1.6 0.5-3.7l-0.1 0q-0.5 0.8-1.2 1.4q-0.7 0.5-1.6 0.8q-0.9 0.4-1.9 0.4q-1.7 0-3-0.8q-1.4-0.8-2.1-2.2q-0.8-1.5-0.8-3.2q0-1.9 0.8-3.3q0.8-1.5 2.3-2.4q1.5-0.8 3.5-0.8q1.2 0 2.5 0.5q1.2 0.4 2.2 1.5q1 1 1.6 2.7q0.6 1.8 0.6 4.4q0 2.5-0.5 4.4q-0.5 1.9-1.4 3.2q-1 1.4-2.3 2.1q-1.3 0.7-3 0.7zm0.2-9.2q0.8 0 1.5-0.3q0.7-0.3 1.2-0.9q0.6-0.5 0.9-1.2q0.2-0.7 0.2-1.5q0-1.1-0.4-2q-0.5-0.8-1.4-1.4q-0.8-0.5-1.9-0.5q-1.1 0-2 0.5q-0.8 0.5-1.3 1.4q-0.5 0.9-0.5 2q0 1.1 0.5 2q0.5 0.9 1.3 1.4q0.8 0.5 1.9 0.5zm12.5 9.1q-0.7 0-1.3-0.6q-0.5-0.5-0.5-1.3q0-0.8 0.5-1.3q0.6-0.5 1.3-0.5q0.8 0 1.4 0.5q0.5 0.5 0.5 1.3q0 0.8-0.5 1.3q-0.6 0.6-1.4 0.6zm0-10q-0.7 0-1.3-0.5q-0.5-0.6-0.5-1.4q0-0.8 0.5-1.3q0.6-0.5 1.3-0.5q0.8 0 1.4 0.5q0.5 0.5 0.5 1.3q0 0.8-0.5 1.4q-0.6 0.5-1.4 0.5zm12.4 10.1q-2.2 0-3.7-1.2q-1.5-1.1-2.3-3.3q-0.8-2.2-0.8-5.2q0-3.1 0.8-5.3q0.8-2.2 2.3-3.3q1.5-1.2 3.7-1.2q2.2 0 3.7 1.2q1.6 1.1 2.4 3.3q0.7 2.2 0.7 5.3q0 3-0.7 5.2q-0.8 2.2-2.3 3.3q-1.6 1.2-3.8 1.2zm0-2.5q1.3 0 2.2-0.9q0.9-0.8 1.4-2.4q0.4-1.6 0.4-3.9q0-2.4-0.4-4q-0.5-1.6-1.4-2.5q-0.9-0.8-2.2-0.8q-1.3 0-2.2 0.8q-0.9 0.9-1.3 2.5q-0.5 1.6-0.5 4q0 2.3 0.5 3.9q0.4 1.6 1.3 2.4q0.9 0.9 2.2 0.9zm16.9 2.5q-2.2 0-3.7-1.2q-1.5-1.1-2.3-3.3q-0.8-2.2-0.8-5.2q0-3.1 0.8-5.3q0.8-2.2 2.3-3.3q1.5-1.2 3.7-1.2q2.2 0 3.7 1.2q1.6 1.1 2.4 3.3q0.7 2.2 0.7 5.3q0 3-0.7 5.2q-0.8 2.2-2.3 3.3q-1.6 1.2-3.8 1.2zm0-2.5q1.3 0 2.2-0.9q0.9-0.8 1.4-2.4q0.4-1.6 0.4-3.9q0-2.4-0.4-4q-0.5-1.6-1.4-2.5q-0.9-0.8-2.2-0.8q-1.3 0-2.2 0.8q-0.9 0.9-1.3 2.5q-0.5 1.6-0.5 4q0 2.3 0.5 3.9q0.4 1.6 1.3 2.4q0.9 0.9 2.2 0.9z"/><g class="slot"><rect data-pill="" x="288" y="160" width="144" height="62" rx="15" fill="var(--illos-if-raised,var(--_if-raised))" stroke="var(--illos-if-line,var(--_if-line))" stroke-width="2"/><g class="on"><rect data-pill="" x="288" y="160" width="144" height="62" rx="15" fill="var(--illos-if-accent-fill,var(--_if-accent-auto-fill,var(--_if-accent-fill)))" stroke="var(--illos-accent,var(--_accent))" stroke-width="2"/></g><g class="tick"><g data-icon="Tick02" transform="translate(304.2,177) scale(1.1667)" fill="none"><path d="M5 14L8.5 17.5L19 6.5" stroke="var(--illos-accent,var(--_accent))" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.714"/></g></g><g class="wipe"><circle cx="318.2" cy="191" r="13" fill="var(--illos-if-raised,var(--_if-raised))" stroke="none"/><circle class="on" cx="318.2" cy="191" r="13" fill="var(--illos-if-accent-fill,var(--_if-accent-auto-fill,var(--_if-accent-fill)))" stroke="none"/></g><g class="shift"><path fill="var(--illos-ink,var(--_ink))" stroke="none" d="M337.1 200.5l-12 0l0-2.4l5 0l0-13.9l-0.1 0l-4.5 3.3l0-2.9l4.1-3l3.4 0l0 16.5l4.1 0zm10.5 0.3q-2.2 0-3.7-1.2q-1.5-1.1-2.3-3.3q-0.8-2.2-0.8-5.2q0-3.1 0.8-5.3q0.8-2.2 2.3-3.3q1.5-1.2 3.7-1.2q2.2 0 3.7 1.2q1.6 1.1 2.4 3.3q0.7 2.2 0.7 5.3q0 3-0.7 5.2q-0.8 2.2-2.3 3.3q-1.6 1.2-3.8 1.2zm0-2.5q1.3 0 2.2-0.9q0.9-0.8 1.4-2.4q0.4-1.6 0.4-3.9q0-2.4-0.4-4q-0.5-1.6-1.4-2.5q-0.9-0.8-2.2-0.8q-1.3 0-2.2 0.8q-0.9 0.9-1.3 2.5q-0.5 1.6-0.5 4q0 2.3 0.5 3.9q0.4 1.6 1.3 2.4q0.9 0.9 2.2 0.9zm12.4 2.4q-0.7 0-1.3-0.6q-0.5-0.5-0.5-1.3q0-0.8 0.5-1.3q0.6-0.5 1.3-0.5q0.8 0 1.4 0.5q0.5 0.5 0.5 1.3q0 0.8-0.5 1.3q-0.6 0.6-1.4 0.6zm0-10q-0.7 0-1.3-0.5q-0.5-0.6-0.5-1.4q0-0.8 0.5-1.3q0.6-0.5 1.3-0.5q0.8 0 1.4 0.5q0.5 0.5 0.5 1.3q0 0.8-0.5 1.4q-0.6 0.5-1.4 0.5zm12.3 10.1q-2 0-3.4-0.7q-1.5-0.7-2.4-1.8q-0.9-1.2-0.9-2.8l2.9 0q0.1 0.9 0.6 1.5q0.5 0.6 1.3 0.9q0.8 0.4 1.8 0.4q1.1 0 2-0.4q0.8-0.4 1.3-1.1q0.5-0.7 0.5-1.6q0-0.9-0.5-1.7q-0.4-0.7-1.4-1.1q-0.9-0.4-2.2-0.4l-1.6 0l0-2.4l1.6 0q1.1 0 1.9-0.3q0.8-0.4 1.2-1.1q0.5-0.6 0.5-1.6q0-0.8-0.4-1.5q-0.4-0.6-1.1-1q-0.8-0.3-1.7-0.3q-0.9 0-1.7 0.3q-0.8 0.3-1.3 0.9q-0.5 0.6-0.6 1.5l-2.7 0q0-1.5 0.9-2.7q0.8-1.2 2.3-1.8q1.4-0.7 3.1-0.7q1.8 0 3.2 0.7q1.3 0.8 2 1.9q0.8 1.2 0.8 2.6q0 1.6-0.9 2.7q-0.9 1.1-2.4 1.5l0 0.1q1.3 0.2 2.2 0.8q0.8 0.6 1.3 1.6q0.5 0.9 0.5 2.1q0 1.6-0.9 2.8q-0.9 1.2-2.4 1.9q-1.5 0.8-3.4 0.8zm16.9 0q-2.2 0-3.7-1.2q-1.5-1.1-2.3-3.3q-0.8-2.2-0.8-5.2q0-3.1 0.8-5.3q0.8-2.2 2.3-3.3q1.5-1.2 3.7-1.2q2.2 0 3.7 1.2q1.6 1.1 2.4 3.3q0.7 2.2 0.7 5.3q0 3-0.7 5.2q-0.8 2.2-2.3 3.3q-1.6 1.2-3.8 1.2zm0-2.5q1.3 0 2.2-0.9q0.9-0.8 1.4-2.4q0.4-1.6 0.4-3.9q0-2.4-0.4-4q-0.5-1.6-1.4-2.5q-0.9-0.8-2.2-0.8q-1.3 0-2.2 0.8q-0.9 0.9-1.3 2.5q-0.5 1.6-0.5 4q0 2.3 0.5 3.9q0.4 1.6 1.3 2.4q0.9 0.9 2.2 0.9z"/><g class="on"><path fill="var(--illos-accent,var(--_accent))" stroke="none" d="M337.1 200.5l-12 0l0-2.4l5 0l0-13.9l-0.1 0l-4.5 3.3l0-2.9l4.1-3l3.4 0l0 16.5l4.1 0zm10.5 0.3q-2.2 0-3.7-1.2q-1.5-1.1-2.3-3.3q-0.8-2.2-0.8-5.2q0-3.1 0.8-5.3q0.8-2.2 2.3-3.3q1.5-1.2 3.7-1.2q2.2 0 3.7 1.2q1.6 1.1 2.4 3.3q0.7 2.2 0.7 5.3q0 3-0.7 5.2q-0.8 2.2-2.3 3.3q-1.6 1.2-3.8 1.2zm0-2.5q1.3 0 2.2-0.9q0.9-0.8 1.4-2.4q0.4-1.6 0.4-3.9q0-2.4-0.4-4q-0.5-1.6-1.4-2.5q-0.9-0.8-2.2-0.8q-1.3 0-2.2 0.8q-0.9 0.9-1.3 2.5q-0.5 1.6-0.5 4q0 2.3 0.5 3.9q0.4 1.6 1.3 2.4q0.9 0.9 2.2 0.9zm12.4 2.4q-0.7 0-1.3-0.6q-0.5-0.5-0.5-1.3q0-0.8 0.5-1.3q0.6-0.5 1.3-0.5q0.8 0 1.4 0.5q0.5 0.5 0.5 1.3q0 0.8-0.5 1.3q-0.6 0.6-1.4 0.6zm0-10q-0.7 0-1.3-0.5q-0.5-0.6-0.5-1.4q0-0.8 0.5-1.3q0.6-0.5 1.3-0.5q0.8 0 1.4 0.5q0.5 0.5 0.5 1.3q0 0.8-0.5 1.4q-0.6 0.5-1.4 0.5zm12.3 10.1q-2 0-3.4-0.7q-1.5-0.7-2.4-1.8q-0.9-1.2-0.9-2.8l2.9 0q0.1 0.9 0.6 1.5q0.5 0.6 1.3 0.9q0.8 0.4 1.8 0.4q1.1 0 2-0.4q0.8-0.4 1.3-1.1q0.5-0.7 0.5-1.6q0-0.9-0.5-1.7q-0.4-0.7-1.4-1.1q-0.9-0.4-2.2-0.4l-1.6 0l0-2.4l1.6 0q1.1 0 1.9-0.3q0.8-0.4 1.2-1.1q0.5-0.6 0.5-1.6q0-0.8-0.4-1.5q-0.4-0.6-1.1-1q-0.8-0.3-1.7-0.3q-0.9 0-1.7 0.3q-0.8 0.3-1.3 0.9q-0.5 0.6-0.6 1.5l-2.7 0q0-1.5 0.9-2.7q0.8-1.2 2.3-1.8q1.4-0.7 3.1-0.7q1.8 0 3.2 0.7q1.3 0.8 2 1.9q0.8 1.2 0.8 2.6q0 1.6-0.9 2.7q-0.9 1.1-2.4 1.5l0 0.1q1.3 0.2 2.2 0.8q0.8 0.6 1.3 1.6q0.5 0.9 0.5 2.1q0 1.6-0.9 2.8q-0.9 1.2-2.4 1.9q-1.5 0.8-3.4 0.8zm16.9 0q-2.2 0-3.7-1.2q-1.5-1.1-2.3-3.3q-0.8-2.2-0.8-5.2q0-3.1 0.8-5.3q0.8-2.2 2.3-3.3q1.5-1.2 3.7-1.2q2.2 0 3.7 1.2q1.6 1.1 2.4 3.3q0.7 2.2 0.7 5.3q0 3-0.7 5.2q-0.8 2.2-2.3 3.3q-1.6 1.2-3.8 1.2zm0-2.5q1.3 0 2.2-0.9q0.9-0.8 1.4-2.4q0.4-1.6 0.4-3.9q0-2.4-0.4-4q-0.5-1.6-1.4-2.5q-0.9-0.8-2.2-0.8q-1.3 0-2.2 0.8q-0.9 0.9-1.3 2.5q-0.5 1.6-0.5 4q0 2.3 0.5 3.9q0.4 1.6 1.3 2.4q0.9 0.9 2.2 0.9z"/></g></g></g><rect data-pill="" x="448" y="160" width="144" height="62" rx="15" fill="var(--illos-if-raised,var(--_if-raised))" stroke="var(--illos-if-line,var(--_if-line))" stroke-width="2"/><path fill="var(--illos-ink,var(--_ink))" stroke="none" d="M497.1 200.5l-12 0l0-2.4l5 0l0-13.9l-0.1 0l-4.5 3.3l0-2.9l4.1-3l3.4 0l0 16.5l4.1 0zm16.8 0l-12 0l0-2.4l5 0l0-13.9l-0.1 0l-4.5 3.3l0-2.9l4.1-3l3.4 0l0 16.5l4.1 0zm6.1 0.2q-0.7 0-1.3-0.6q-0.5-0.5-0.5-1.3q0-0.8 0.5-1.3q0.6-0.5 1.3-0.5q0.8 0 1.4 0.5q0.5 0.5 0.5 1.3q0 0.8-0.5 1.3q-0.6 0.6-1.4 0.6zm0-10q-0.7 0-1.3-0.5q-0.5-0.6-0.5-1.4q0-0.8 0.5-1.3q0.6-0.5 1.3-0.5q0.8 0 1.4 0.5q0.5 0.5 0.5 1.3q0 0.8-0.5 1.4q-0.6 0.5-1.4 0.5zm12.3 10.1q-2 0-3.4-0.7q-1.5-0.7-2.4-1.8q-0.9-1.2-0.9-2.8l2.9 0q0.1 0.9 0.6 1.5q0.5 0.6 1.3 0.9q0.8 0.4 1.8 0.4q1.1 0 2-0.4q0.8-0.4 1.3-1.1q0.5-0.7 0.5-1.6q0-0.9-0.5-1.7q-0.4-0.7-1.4-1.1q-0.9-0.4-2.2-0.4l-1.6 0l0-2.4l1.6 0q1.1 0 1.9-0.3q0.8-0.4 1.2-1.1q0.5-0.6 0.5-1.6q0-0.8-0.4-1.5q-0.4-0.6-1.1-1q-0.8-0.3-1.7-0.3q-0.9 0-1.7 0.3q-0.8 0.3-1.3 0.9q-0.5 0.6-0.6 1.5l-2.7 0q0-1.5 0.9-2.7q0.8-1.2 2.3-1.8q1.4-0.7 3.1-0.7q1.8 0 3.2 0.7q1.3 0.8 2 1.9q0.8 1.2 0.8 2.6q0 1.6-0.9 2.7q-0.9 1.1-2.4 1.5l0 0.1q1.3 0.2 2.2 0.8q0.8 0.6 1.3 1.6q0.5 0.9 0.5 2.1q0 1.6-0.9 2.8q-0.9 1.2-2.4 1.9q-1.5 0.8-3.4 0.8zm16.9 0q-2.2 0-3.7-1.2q-1.5-1.1-2.3-3.3q-0.8-2.2-0.8-5.2q0-3.1 0.8-5.3q0.8-2.2 2.3-3.3q1.5-1.2 3.7-1.2q2.2 0 3.7 1.2q1.6 1.1 2.4 3.3q0.7 2.2 0.7 5.3q0 3-0.7 5.2q-0.8 2.2-2.3 3.3q-1.6 1.2-3.8 1.2zm0-2.5q1.3 0 2.2-0.9q0.9-0.8 1.4-2.4q0.4-1.6 0.4-3.9q0-2.4-0.4-4q-0.5-1.6-1.4-2.5q-0.9-0.8-2.2-0.8q-1.3 0-2.2 0.8q-0.9 0.9-1.3 2.5q-0.5 1.6-0.5 4q0 2.3 0.5 3.9q0.4 1.6 1.3 2.4q0.9 0.9 2.2 0.9z"/><rect data-pill="" x="128" y="236" width="144" height="62" rx="15" fill="var(--illos-if-raised,var(--_if-raised))" stroke="var(--illos-if-line,var(--_if-line))" stroke-width="2"/><path fill="var(--illos-ink,var(--_ink))" stroke="none" d="M185.5 276.5l-12 0l0-2.4l5 0l0-13.9l-0.1 0l-4.5 3.3l0-2.9l4.1-3l3.4 0l0 16.5l4.1 0zm6 0.2q-0.7 0-1.3-0.6q-0.5-0.5-0.5-1.3q0-0.8 0.5-1.3q0.6-0.5 1.3-0.5q0.8 0 1.4 0.5q0.5 0.5 0.5 1.3q0 0.8-0.5 1.3q-0.6 0.6-1.4 0.6zm0-10q-0.7 0-1.3-0.5q-0.5-0.6-0.5-1.4q0-0.8 0.5-1.3q0.6-0.5 1.3-0.5q0.8 0 1.4 0.5q0.5 0.5 0.5 1.3q0 0.8-0.5 1.4q-0.6 0.5-1.4 0.5zm12.4 10.1q-2.2 0-3.7-1.2q-1.5-1.1-2.3-3.3q-0.8-2.2-0.8-5.2q0-3.1 0.8-5.3q0.8-2.2 2.3-3.3q1.5-1.2 3.7-1.2q2.2 0 3.7 1.2q1.6 1.1 2.4 3.3q0.7 2.2 0.7 5.3q0 3-0.7 5.2q-0.8 2.2-2.3 3.3q-1.6 1.2-3.8 1.2zm0-2.5q1.3 0 2.2-0.9q0.9-0.8 1.4-2.4q0.4-1.6 0.4-3.9q0-2.4-0.4-4q-0.5-1.6-1.4-2.5q-0.9-0.8-2.2-0.8q-1.3 0-2.2 0.8q-0.9 0.9-1.3 2.5q-0.5 1.6-0.5 4q0 2.3 0.5 3.9q0.4 1.6 1.3 2.4q0.9 0.9 2.2 0.9zm16.9 2.5q-2.2 0-3.7-1.2q-1.5-1.1-2.3-3.3q-0.8-2.2-0.8-5.2q0-3.1 0.8-5.3q0.8-2.2 2.3-3.3q1.5-1.2 3.7-1.2q2.2 0 3.7 1.2q1.6 1.1 2.4 3.3q0.7 2.2 0.7 5.3q0 3-0.7 5.2q-0.8 2.2-2.3 3.3q-1.6 1.2-3.8 1.2zm0-2.5q1.3 0 2.2-0.9q0.9-0.8 1.4-2.4q0.4-1.6 0.4-3.9q0-2.4-0.4-4q-0.5-1.6-1.4-2.5q-0.9-0.8-2.2-0.8q-1.3 0-2.2 0.8q-0.9 0.9-1.3 2.5q-0.5 1.6-0.5 4q0 2.3 0.5 3.9q0.4 1.6 1.3 2.4q0.9 0.9 2.2 0.9z"/><rect data-pill="" x="288" y="236" width="144" height="62" rx="15" fill="var(--illos-if-raised,var(--_if-raised))" stroke="var(--illos-if-line,var(--_if-line))" stroke-width="2"/><path fill="var(--illos-ink,var(--_ink))" stroke="none" d="M345.5 276.5l-12.5 0l0-2.1l6.4-6.6q1-1.1 1.7-1.9q0.6-0.8 1-1.5q0.3-0.7 0.3-1.6q0-0.9-0.4-1.6q-0.5-0.7-1.2-1.1q-0.8-0.3-1.7-0.3q-1 0-1.8 0.4q-0.7 0.4-1.1 1.1q-0.4 0.8-0.4 1.8l-2.8 0q0-1.7 0.8-3q0.8-1.3 2.2-2.1q1.3-0.7 3.1-0.7q1.8 0 3.2 0.7q1.3 0.8 2.1 2q0.8 1.2 0.8 2.7q0 1.1-0.4 2q-0.4 1-1.3 2.3q-1 1.2-2.8 3l-3.7 3.9l0 0.1l8.5 0zm6 0.2q-0.7 0-1.3-0.6q-0.5-0.5-0.5-1.3q0-0.8 0.5-1.3q0.6-0.5 1.3-0.5q0.8 0 1.4 0.5q0.5 0.5 0.5 1.3q0 0.8-0.5 1.3q-0.6 0.6-1.4 0.6zm0-10q-0.7 0-1.3-0.5q-0.5-0.6-0.5-1.4q0-0.8 0.5-1.3q0.6-0.5 1.3-0.5q0.8 0 1.4 0.5q0.5 0.5 0.5 1.3q0 0.8-0.5 1.4q-0.6 0.5-1.4 0.5zm12.4 10.1q-2 0-3.4-0.7q-1.5-0.7-2.4-1.8q-0.9-1.2-0.9-2.8l2.9 0q0.1 0.9 0.6 1.5q0.5 0.6 1.3 0.9q0.8 0.4 1.8 0.4q1.1 0 2-0.4q0.8-0.4 1.3-1.1q0.5-0.7 0.5-1.6q0-0.9-0.5-1.7q-0.4-0.7-1.4-1.1q-0.9-0.4-2.2-0.4l-1.6 0l0-2.4l1.6 0q1.1 0 1.9-0.3q0.8-0.4 1.2-1.1q0.5-0.6 0.5-1.6q0-0.8-0.4-1.5q-0.4-0.6-1.1-1q-0.8-0.3-1.7-0.3q-0.9 0-1.7 0.3q-0.8 0.3-1.3 0.9q-0.5 0.6-0.6 1.5l-2.7 0q0-1.5 0.9-2.7q0.8-1.2 2.3-1.8q1.4-0.7 3.1-0.7q1.8 0 3.2 0.7q1.3 0.8 2 1.9q0.8 1.2 0.8 2.6q0 1.6-0.9 2.7q-0.9 1.1-2.4 1.5l0 0.1q1.3 0.2 2.2 0.8q0.8 0.6 1.3 1.6q0.5 0.9 0.5 2.1q0 1.6-0.9 2.8q-0.9 1.2-2.4 1.9q-1.5 0.8-3.4 0.8zm16.9 0q-2.2 0-3.7-1.2q-1.5-1.1-2.3-3.3q-0.8-2.2-0.8-5.2q0-3.1 0.8-5.3q0.8-2.2 2.3-3.3q1.5-1.2 3.7-1.2q2.2 0 3.7 1.2q1.6 1.1 2.4 3.3q0.7 2.2 0.7 5.3q0 3-0.7 5.2q-0.8 2.2-2.3 3.3q-1.6 1.2-3.8 1.2zm0-2.5q1.3 0 2.2-0.9q0.9-0.8 1.4-2.4q0.4-1.6 0.4-3.9q0-2.4-0.4-4q-0.5-1.6-1.4-2.5q-0.9-0.8-2.2-0.8q-1.3 0-2.2 0.8q-0.9 0.9-1.3 2.5q-0.5 1.6-0.5 4q0 2.3 0.5 3.9q0.4 1.6 1.3 2.4q0.9 0.9 2.2 0.9z"/><rect data-pill="" x="448" y="236" width="144" height="62" rx="15" fill="var(--illos-if-raised,var(--_if-raised))" stroke="var(--illos-if-line,var(--_if-line))" stroke-width="2"/><path fill="var(--illos-ink,var(--_ink))" stroke="none" d="M501.1 272.8l-9 0l0-2.3l8.2-12.9l3.5 0l0 12.8l2.5 0l0 2.4l-2.5 0l0 3.7l-2.7 0l0-3.7zm-6-2.4l6 0l0-9.4l-0.2 0l-5.8 9.2zm16.4 6.3q-0.7 0-1.3-0.6q-0.5-0.5-0.5-1.3q0-0.8 0.5-1.3q0.6-0.5 1.3-0.5q0.8 0 1.4 0.5q0.5 0.5 0.5 1.3q0 0.8-0.5 1.3q-0.6 0.6-1.4 0.6zm0-10q-0.7 0-1.3-0.5q-0.5-0.6-0.5-1.4q0-0.8 0.5-1.3q0.6-0.5 1.3-0.5q0.8 0 1.4 0.5q0.5 0.5 0.5 1.3q0 0.8-0.5 1.4q-0.6 0.5-1.4 0.5zm12.4 10.1q-2.2 0-3.7-1.2q-1.5-1.1-2.3-3.3q-0.8-2.2-0.8-5.2q0-3.1 0.8-5.3q0.8-2.2 2.3-3.3q1.5-1.2 3.7-1.2q2.2 0 3.7 1.2q1.6 1.1 2.4 3.3q0.7 2.2 0.7 5.3q0 3-0.7 5.2q-0.8 2.2-2.3 3.3q-1.6 1.2-3.8 1.2zm0-2.5q1.3 0 2.2-0.9q0.9-0.8 1.4-2.4q0.4-1.6 0.4-3.9q0-2.4-0.4-4q-0.5-1.6-1.4-2.5q-0.9-0.8-2.2-0.8q-1.3 0-2.2 0.8q-0.9 0.9-1.3 2.5q-0.5 1.6-0.5 4q0 2.3 0.5 3.9q0.4 1.6 1.3 2.4q0.9 0.9 2.2 0.9zm16.9 2.5q-2.2 0-3.7-1.2q-1.5-1.1-2.3-3.3q-0.8-2.2-0.8-5.2q0-3.1 0.8-5.3q0.8-2.2 2.3-3.3q1.5-1.2 3.7-1.2q2.2 0 3.7 1.2q1.6 1.1 2.4 3.3q0.7 2.2 0.7 5.3q0 3-0.7 5.2q-0.8 2.2-2.3 3.3q-1.6 1.2-3.8 1.2zm0-2.5q1.3 0 2.2-0.9q0.9-0.8 1.4-2.4q0.4-1.6 0.4-3.9q0-2.4-0.4-4q-0.5-1.6-1.4-2.5q-0.9-0.8-2.2-0.8q-1.3 0-2.2 0.8q-0.9 0.9-1.3 2.5q-0.5 1.6-0.5 4q0 2.3 0.5 3.9q0.4 1.6 1.3 2.4q0.9 0.9 2.2 0.9z"/><g class="pick"><path fill="var(--illos-if-muted,var(--_if-muted))" stroke="none" d="M133.2 361.5l-2.7 0l0-21.1l7.3 0q2.4 0 4 0.9q1.6 0.9 2.4 2.4q0.8 1.5 0.8 3.4q0 1.9-0.8 3.4q-0.8 1.6-2.4 2.5q-1.6 0.9-4 0.9l-4.6 0l0 7.6zm0-18.7l0 8.7l4.5 0q1.6 0 2.6-0.6q1.1-0.5 1.5-1.5q0.5-1 0.5-2.3q0-1.2-0.5-2.2q-0.4-1-1.5-1.6q-1-0.5-2.7-0.5zm18.1 18.7l-2.6 0l0-15.8l2.6 0l0 15.8zm-1.3-18.4q-0.7 0-1.2-0.5q-0.5-0.5-0.5-1.2q0-0.7 0.5-1.2q0.5-0.5 1.2-0.5q0.8 0 1.3 0.5q0.5 0.5 0.5 1.2q0 0.7-0.5 1.2q-0.5 0.5-1.3 0.5zm12.2 18.7q-2.2 0-3.8-1q-1.6-1-2.5-2.8q-0.9-1.9-0.9-4.3q0-2.5 0.9-4.3q0.9-1.9 2.5-2.9q1.6-1 3.8-1q1.1 0 2.1 0.3q1.1 0.3 1.9 0.8q0.9 0.6 1.5 1.4q0.6 0.8 0.9 1.8l-2.5 0.7q-0.1-0.6-0.5-1.1q-0.3-0.5-0.8-0.9q-0.5-0.3-1.2-0.6q-0.6-0.1-1.4-0.1q-1.6 0-2.6 0.8q-1 0.8-1.5 2.2q-0.5 1.3-0.5 2.9q0 1.5 0.5 2.9q0.5 1.3 1.5 2.1q1 0.9 2.6 0.9q0.8 0 1.4-0.3q0.7-0.2 1.2-0.6q0.5-0.3 0.9-0.9q0.3-0.5 0.5-1.2l2.5 0.7q-0.4 1.1-1 1.9q-0.6 0.9-1.4 1.4q-0.9 0.6-1.9 0.9q-1.1 0.3-2.2 0.3zm12.7-0.3l-2.6 0l0-21.1l2.6 0l0 12.2l0.3 0l6.8-6.9l3.1 0l-6.6 6.8l7.1 9l-3.3 0l-5.7-7.4l-1.7 1.6zm26 0.4q-1.5 0-2.7-0.6q-1.3-0.6-2-1.7q-0.7-1-0.7-2.6q0-1.4 0.5-2.2q0.6-0.9 1.5-1.4q0.8-0.4 1.9-0.7q1.1-0.2 2.2-0.4q1.5-0.1 2.3-0.2q0.9-0.1 1.4-0.4q0.4-0.2 0.4-0.8l0-0.1q0-1-0.4-1.7q-0.3-0.7-1.1-1q-0.7-0.4-1.8-0.4q-1.1 0-2 0.4q-0.8 0.3-1.3 0.8q-0.5 0.6-0.7 1.1l-2.5-0.8q0.6-1.4 1.7-2.2q1-0.8 2.2-1.2q1.3-0.3 2.5-0.3q0.8 0 1.8 0.2q1 0.2 2 0.7q0.9 0.6 1.5 1.7q0.6 1.1 0.6 3l0 10.4l-2.5 0l0-2.2l-0.1 0q-0.3 0.6-0.9 1.2q-0.6 0.6-1.5 1q-1 0.4-2.3 0.4zm0.4-2.3q1.4 0 2.4-0.5q1-0.6 1.5-1.5q0.5-0.9 0.5-1.8l0-2.2q-0.2 0.2-0.7 0.3q-0.5 0.2-1.2 0.3q-0.7 0.1-1.3 0.2q-0.6 0-1 0.1q-0.9 0.1-1.7 0.4q-0.8 0.3-1.3 0.8q-0.5 0.5-0.5 1.4q0 0.8 0.5 1.4q0.4 0.6 1.1 0.8q0.8 0.3 1.7 0.3zm22.5-13.9l3.3 0l0 2.1l-3.3 0l0 9.6q0 1.1 0.4 1.5q0.5 0.5 1.5 0.5q0.2 0 0.6 0q0.4-0.1 0.7-0.1l0.5 2.1q-0.4 0.2-0.9 0.2q-0.5 0.1-1 0.1q-2 0-3.2-1.1q-1.1-1.1-1.1-3l0-9.8l-2.4 0l0-2.1l2.4 0l0-3.8l2.5 0zm9.1 15.8l-2.6 0l0-15.8l2.6 0l0 15.8zm-1.3-18.4q-0.7 0-1.2-0.5q-0.5-0.5-0.5-1.2q0-0.7 0.5-1.2q0.5-0.5 1.2-0.5q0.8 0 1.3 0.5q0.5 0.5 0.5 1.2q0 0.7-0.5 1.2q-0.5 0.5-1.3 0.5zm8.3 18.4l-2.6 0l0-15.8l2.5 0l0 2.9q0.3-0.9 0.9-1.5q0.7-0.9 1.6-1.3q0.9-0.4 2-0.4q1.7 0 2.8 1q0.8 0.9 1.2 2.2q0.3-0.8 0.8-1.4q0.8-0.9 1.9-1.3q1-0.5 2.3-0.5q1.4 0 2.5 0.6q1.1 0.6 1.8 1.8q0.7 1.2 0.7 3l0 10.7l-2.6 0l0-10.6q0-1.7-0.9-2.5q-1-0.7-2.3-0.7q-1 0-1.8 0.4q-0.8 0.5-1.2 1.3q-0.4 0.8-0.4 1.8l0 10.3l-2.6 0l0-10.9q0-1.3-0.9-2.1q-0.8-0.8-2.2-0.8q-0.9 0-1.7 0.4q-0.8 0.5-1.3 1.3q-0.5 0.9-0.5 2.1zm29.5 0.3q-2.3 0-4-1q-1.6-1-2.5-2.8q-0.9-1.9-0.9-4.3q0-2.4 0.9-4.3q0.8-1.8 2.4-2.9q1.6-1 3.8-1q1.3 0 2.5 0.4q1.2 0.4 2.2 1.3q1 1 1.6 2.5q0.6 1.5 0.6 3.7l0 1l-11.5 0q0.1 1.6 0.7 2.7q0.6 1.2 1.7 1.8q1.1 0.7 2.5 0.7q0.9 0 1.7-0.3q0.8-0.3 1.3-0.8q0.6-0.6 0.9-1.4l2.4 0.7q-0.3 1.2-1.2 2.1q-0.9 0.9-2.2 1.4q-1.3 0.5-2.9 0.5zm-4.8-9.5l8.8 0q-0.1-1.1-0.5-2q-0.4-1.2-1.4-1.9q-1-0.7-2.4-0.7q-1.4 0-2.5 0.7q-1 0.7-1.5 1.9q-0.5 0.9-0.5 2z"/></g><g class="booked"><rect data-pill="" x="128" y="322" width="224" height="58" rx="15" fill="var(--illos-if-accent-fill,var(--_if-accent-auto-fill,var(--_if-accent-fill)))" stroke="none" stroke-width="2"/><g transform="translate(16.5,0)"><g data-icon="CalendarCheck01" transform="translate(150,334) scale(1.4167)" fill="none"><path d="M16 2V6M8 2V6" stroke="var(--illos-accent,var(--_accent))" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.412"/><path d="M3 10H21" stroke="var(--illos-accent,var(--_accent))" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.412"/><path d="M21 14V12C21 8.22876 21 6.34315 19.8284 5.17157C18.6569 4 16.7712 4 13 4H11C7.22876 4 5.34315 4 4.17157 5.17157C3 6.34315 3 8.22876 3 12V14C3 17.7712 3 19.6569 4.17157 20.8284C5.34315 22 7.22876 22 11 22H12" stroke="var(--illos-accent,var(--_accent))" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.412"/><path d="M15 20.3333C15 20.3333 15.875 20.3333 16.75 22C16.75 22 19.5294 17.8333 22 17" stroke="var(--illos-accent,var(--_accent))" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.412"/></g><path fill="var(--illos-accent,var(--_accent))" stroke="none" d="M205.4 360.5l-7.3 0l0-18.9l7 0q2 0 3.3 0.6q1.3 0.7 2 1.8q0.6 1.2 0.6 2.5q0 1.2-0.4 2q-0.4 0.8-1.2 1.3q-0.7 0.5-1.6 0.7l0 0.2q1 0.1 1.9 0.6q0.9 0.6 1.5 1.6q0.6 1 0.6 2.5q0 1.4-0.7 2.6q-0.7 1.2-2.1 1.8q-1.4 0.7-3.6 0.7zm-4.4-8.5l0 6l4.1 0q2 0 2.9-0.8q0.9-0.8 0.9-1.9q0-0.9-0.5-1.7q-0.4-0.7-1.2-1.2q-0.9-0.4-2-0.4l-4.2 0zm0-7.9l0 5.7l3.8 0q0.9 0 1.7-0.4q0.8-0.4 1.2-1q0.5-0.7 0.5-1.6q0-1.2-0.8-2q-0.9-0.7-2.5-0.7zm19.9 16.7q-1.9 0-3.4-0.9q-1.5-0.9-2.4-2.6q-0.8-1.6-0.8-3.8q0-2.2 0.8-3.9q0.9-1.6 2.4-2.6q1.5-0.9 3.4-0.9q2.1 0 3.5 0.9q1.5 1 2.4 2.6q0.8 1.7 0.8 3.9q0 2.2-0.8 3.8q-0.9 1.7-2.4 2.6q-1.4 0.9-3.5 0.9zm0-2.4q1.3 0 2.2-0.7q0.8-0.6 1.2-1.8q0.5-1.1 0.5-2.4q0-1.4-0.5-2.5q-0.4-1.2-1.2-1.8q-0.9-0.7-2.2-0.7q-1.2 0-2.1 0.7q-0.8 0.6-1.2 1.8q-0.4 1.1-0.4 2.5q0 1.3 0.4 2.4q0.4 1.2 1.2 1.8q0.9 0.7 2.1 0.7zm15.7 2.4q-1.9 0-3.4-0.9q-1.5-0.9-2.4-2.6q-0.8-1.6-0.8-3.8q0-2.2 0.8-3.9q0.9-1.6 2.4-2.6q1.5-0.9 3.4-0.9q2.1 0 3.5 0.9q1.5 1 2.4 2.6q0.8 1.7 0.8 3.9q0 2.2-0.8 3.8q-0.9 1.7-2.4 2.6q-1.4 0.9-3.5 0.9zm0-2.4q1.3 0 2.2-0.7q0.8-0.6 1.2-1.8q0.5-1.1 0.5-2.4q0-1.4-0.5-2.5q-0.4-1.2-1.2-1.8q-0.9-0.7-2.2-0.7q-1.2 0-2.1 0.7q-0.8 0.6-1.2 1.8q-0.4 1.1-0.4 2.5q0 1.3 0.4 2.4q0.4 1.2 1.2 1.8q0.9 0.7 2.1 0.7zm12.6 2.1l-2.8 0l0-18.9l2.8 0l0 10.7l0.2 0l5.6-6l3.4 0l-5.7 6.1l6.1 8.1l-3.5 0l-4.8-6.4l-1.3 1.4zm17.2 0.3q-2.1 0-3.6-0.9q-1.5-0.9-2.4-2.5q-0.8-1.7-0.8-3.9q0-2.2 0.8-3.8q0.8-1.7 2.3-2.6q1.5-1 3.5-1q1.2 0 2.3 0.4q1.1 0.4 2 1.3q0.9 0.8 1.5 2.2q0.5 1.3 0.5 3.3l0 1l-10.1 0q0.1 1.2 0.5 2.1q0.5 1.1 1.4 1.6q0.9 0.5 2.1 0.5q0.8 0 1.4-0.2q0.7-0.3 1.1-0.7q0.5-0.5 0.7-1.1l2.7 0.6q-0.4 1.1-1.2 1.9q-0.8 0.9-2 1.3q-1.2 0.5-2.7 0.5zm-4-8.6l7.3 0q-0.1-0.9-0.4-1.7q-0.4-0.9-1.1-1.5q-0.8-0.6-2-0.6q-1.2 0-2.1 0.6q-0.8 0.6-1.2 1.5q-0.4 0.8-0.5 1.7zm18.5 8.6q-1.8 0-3.1-0.9q-1.4-0.9-2.1-2.5q-0.8-1.7-0.8-4q0-2.3 0.8-3.9q0.8-1.6 2.1-2.5q1.4-0.9 3.1-0.9q1.3 0 2.1 0.5q0.8 0.4 1.2 1q0.5 0.6 0.7 1l0.2 0l0-7l2.8 0l0 18.9l-2.7 0l0-2.2l-0.3 0q-0.2 0.4-0.7 1q-0.4 0.6-1.2 1q-0.9 0.5-2.1 0.5zm0.6-2.4q1.2 0 2-0.6q0.8-0.7 1.2-1.8q0.5-1.1 0.5-2.6q0-1.5-0.5-2.6q-0.4-1.1-1.2-1.7q-0.8-0.6-2-0.6q-1.3 0-2.1 0.7q-0.8 0.6-1.2 1.7q-0.4 1.1-0.4 2.5q0 1.4 0.4 2.6q0.4 1.1 1.2 1.7q0.9 0.7 2.1 0.7z"/></g></g><g class="cancel"><rect x="368" y="322" width="224" height="58" rx="15" fill="var(--illos-if-raised,var(--_if-raised))" stroke="var(--illos-if-line,var(--_if-line))" stroke-width="2"/><path transform="translate(-31.5,0)" fill="var(--illos-ink,var(--_ink))" stroke="none" d="M490.8 360.8q-2.5 0-4.4-1.2q-2-1.2-3.1-3.4q-1.1-2.1-1.1-5.1q0-3.1 1.1-5.3q1.1-2.1 3.1-3.3q1.9-1.2 4.4-1.2q1.5 0 2.8 0.5q1.3 0.4 2.3 1.2q1 0.8 1.7 2q0.7 1.2 0.9 2.7l-2.9 0q-0.1-0.9-0.6-1.6q-0.4-0.7-1.1-1.2q-0.6-0.4-1.4-0.7q-0.8-0.2-1.7-0.2q-1.6 0-2.9 0.8q-1.3 0.8-2.1 2.4q-0.7 1.6-0.7 3.9q0 2.2 0.8 3.8q0.7 1.6 2 2.4q1.3 0.8 2.9 0.8q0.9 0 1.7-0.2q0.8-0.3 1.4-0.8q0.7-0.4 1.1-1.1q0.5-0.7 0.6-1.6l3 0q-0.3 1.4-0.9 2.5q-0.7 1.2-1.7 2.1q-1 0.8-2.4 1.3q-1.3 0.5-2.8 0.5zm15 0q-1.4 0-2.5-0.5q-1.1-0.5-1.7-1.5q-0.6-0.9-0.6-2.3q0-1.2 0.4-2q0.5-0.8 1.3-1.2q0.8-0.5 1.7-0.7q1-0.2 2-0.4q1.3-0.1 2.1-0.2q0.7-0.1 1.1-0.3q0.4-0.2 0.4-0.7l0-0.1q0-0.8-0.3-1.4q-0.3-0.5-0.9-0.8q-0.6-0.3-1.5-0.3q-1 0-1.6 0.3q-0.7 0.3-1.1 0.7q-0.4 0.5-0.6 0.9l-2.6-0.6q0.4-1.3 1.3-2.1q0.9-0.8 2.1-1.1q1.2-0.4 2.4-0.4q0.9 0 1.9 0.2q0.9 0.2 1.8 0.8q0.8 0.5 1.4 1.5q0.5 0.9 0.5 2.5l0 9.4l-2.7 0l0-1.9l-0.2 0q-0.2 0.5-0.8 1q-0.5 0.5-1.4 0.9q-0.8 0.3-1.9 0.3zm0.6-2.2q1.1 0 1.9-0.5q0.8-0.4 1.3-1.2q0.4-0.7 0.4-1.5l0-1.8q-0.1 0.1-0.6 0.2q-0.4 0.2-0.9 0.3q-0.6 0.1-1.1 0.1q-0.5 0.1-0.8 0.1q-0.8 0.1-1.5 0.4q-0.6 0.2-1 0.6q-0.4 0.5-0.4 1.2q0 0.7 0.4 1.2q0.3 0.4 0.9 0.6q0.6 0.3 1.4 0.3zm13-6.5l0 8.4l-2.8 0l0-14.2l2.6 0l0.1 2.7q0.6-1.3 1.5-2q1.2-0.9 2.8-0.9q1.5 0 2.6 0.6q1 0.6 1.7 1.8q0.6 1.2 0.6 3l0 9l-2.8 0l0-8.7q0-1.5-0.8-2.4q-0.8-0.8-2.2-0.8q-1 0-1.7 0.4q-0.8 0.4-1.2 1.2q-0.4 0.8-0.4 1.9zm18.7 8.7q-2 0-3.4-0.9q-1.5-0.9-2.4-2.6q-0.8-1.6-0.8-3.8q0-2.2 0.8-3.9q0.9-1.6 2.4-2.6q1.4-0.9 3.4-0.9q1.2 0 2.1 0.3q1 0.3 1.8 0.8q0.7 0.6 1.3 1.4q0.5 0.7 0.8 1.7l-2.7 0.7q-0.1-0.6-0.4-1q-0.3-0.5-0.7-0.8q-0.4-0.4-0.9-0.5q-0.6-0.2-1.2-0.2q-1.3 0-2.2 0.7q-0.8 0.6-1.2 1.8q-0.4 1.1-0.4 2.5q0 1.3 0.4 2.5q0.4 1.1 1.2 1.8q0.9 0.6 2.2 0.6q0.6 0 1.2-0.2q0.5-0.1 0.9-0.5q0.5-0.3 0.8-0.8q0.3-0.5 0.4-1l2.6 0.6q-0.2 1-0.8 1.8q-0.5 0.8-1.3 1.3q-0.8 0.6-1.8 0.9q-0.9 0.3-2.1 0.3zm15.2 0q-2.1 0-3.6-0.9q-1.5-0.9-2.4-2.5q-0.8-1.7-0.8-3.9q0-2.2 0.8-3.8q0.8-1.7 2.3-2.6q1.5-1 3.5-1q1.2 0 2.3 0.4q1.1 0.4 2 1.3q0.9 0.8 1.5 2.2q0.5 1.3 0.5 3.3l0 1l-10.1 0q0.1 1.2 0.5 2.1q0.5 1.1 1.4 1.6q0.9 0.5 2.1 0.5q0.8 0 1.4-0.2q0.7-0.3 1.1-0.7q0.5-0.5 0.7-1.1l2.7 0.6q-0.4 1.1-1.2 1.9q-0.8 0.9-2 1.3q-1.2 0.5-2.7 0.5zm-4-8.6l7.3 0q-0.1-0.9-0.4-1.7q-0.4-0.9-1.1-1.5q-0.8-0.6-2-0.6q-1.2 0-2.1 0.6q-0.8 0.6-1.2 1.5q-0.4 0.8-0.5 1.7zm13.2-10.6l2.8 0l0 18.9l-2.8 0z"/></g><g class="cur-move"><g class="cur-press"><g data-icon="Cursor01" transform="translate(-15.19,-4) scale(2)" fill="var(--illos-if-cursor,var(--_if-cursor))"><path d="M5.10772 14.3857L5.58594 7.91256C5.61875 7.46854 5.64642 7.05187 5.67232 6.66186C5.85017 3.98379 5.94481 2.55876 7.04807 2.10979C8.15132 1.66082 9.2022 2.61969 11.1771 4.42168C11.4647 4.68413 11.772 4.96446 12.1018 5.26093L16.9102 9.58273C18.2626 10.7983 18.9389 11.4062 18.9934 11.9885C19.0309 12.3882 18.9067 12.7862 18.6489 13.0924C18.2733 13.5385 17.3734 13.6473 15.5737 13.8647C14.8156 13.9563 14.4365 14.0021 14.2073 14.2038C14.0479 14.344 13.9376 14.5321 13.8925 14.7404C13.8277 15.0399 13.9707 15.3964 14.2567 16.1095L15.7394 19.8058C15.9107 20.2328 15.9963 20.4464 15.995 20.6429C15.9932 20.9078 15.8865 21.1609 15.6986 21.3462C15.5591 21.4837 15.3471 21.57 14.9232 21.7425C14.4993 21.915 14.2873 22.0013 14.0921 22C13.8292 21.9982 13.5778 21.8907 13.3939 21.7015C13.2574 21.561 13.1717 21.3475 13.0004 20.9204L11.5177 17.2241C11.2317 16.5111 11.0887 16.1545 10.8355 15.9844C10.6595 15.8662 10.4503 15.8081 10.239 15.8187C9.935 15.834 9.63074 16.0663 9.02224 16.5308C7.57763 17.6337 6.85532 18.1851 6.27746 18.1269C5.88085 18.0871 5.51701 17.8877 5.26831 17.574C4.90595 17.1169 4.9732 16.2065 5.10772 14.3857Z" stroke="var(--illos-if-cursor-edge,var(--_if-cursor-edge))" stroke-linejoin="round" stroke-width="1"/></g></g></g>
</svg>`;

export type BookingContact = {
  name: string;
  email: string;
};

export type IllosBookingCardProps = {
  title?: string;
  description?: ReactNode;

  duration?: number;

  startDate?: Date;

  getTimes?: (day: Date) => string[];

  defaultTime?: string;

  onConfirm?: (start: Date, contact: BookingContact) => void | Promise<void>;

  accent?: string;
  className?: string;
};

export const SLOT_GRID = "grid grid-cols-2 gap-2 sm:grid-cols-4 md:grid-cols-3";

const PICKED =
  "cursor-pointer bg-[color-mix(in_oklab,var(--illos-accent)_14%,var(--card))] text-foreground shadow-[inset_0_0_0_1.5px_var(--illos-accent)]";

const SAMPLE = ["09:00", "09:30", "10:00", "10:30", "11:30", "13:00", "14:30", "15:30", "16:00", "16:30", "17:00"];

const sampleTimes = (day: Date) =>
  SAMPLE.filter((t, i) => t === "10:30" || (day.getDate() * 7 + i * 3) % 5 !== 0);

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const mondayOf = (d: Date) => addDays(startOfDay(d), -((d.getDay() + 6) % 7));
const at = (day: Date, hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return new Date(day.getFullYear(), day.getMonth(), day.getDate(), h, m);
};

const fmt = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-GB", o);
const short = fmt({ weekday: "short", day: "numeric", month: "short" });
const long = fmt({ weekday: "long", day: "numeric", month: "long" });
const monthYear = fmt({ month: "long", year: "numeric" });
const weekday = fmt({ weekday: "short" });
const clock = fmt({ hour: "numeric", minute: "2-digit", hour12: true });
const zone = () =>
  new Intl.DateTimeFormat("en-GB", { timeZoneName: "short" })
    .formatToParts(new Date())
    .find((p) => p.type === "timeZoneName")?.value;


const FIELD =
  "h-10 w-full rounded-[10px] bg-transparent px-3 text-sm text-foreground shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--foreground)_14%,transparent)] outline-none placeholder:text-muted-foreground aria-[invalid=true]:shadow-[inset_0_0_0_1.5px_var(--destructive)]";

function Countdown({ target }: { target: Date }) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  const minutesLeft = Math.max(0, Math.floor((target.getTime() - now) / 60_000));
  const parts = [
    { label: "days", value: Math.floor(minutesLeft / 1440) },
    { label: "hours", value: Math.floor((minutesLeft % 1440) / 60) },
    { label: "minutes", value: minutesLeft % 60 },
  ];

  return (
    <div className="flex w-full flex-col items-center gap-3 border-t border-border pt-6 text-center">
      <p className="text-sm font-medium text-muted-foreground">Your call starts in</p>
      <div role="timer" className="flex items-end justify-center gap-2 text-foreground sm:gap-4">
        {parts.map((part, i) => (
          <Fragment key={part.label}>
            {i > 0 && <span aria-hidden="true" className="pb-7 text-[72px] font-semibold leading-none">:</span>}
            <div className="flex flex-col items-center gap-1">
              <Counter value={part.value} minDigits={2} fontSize={72} fontWeight={600} />
              <span className="text-sm text-muted-foreground">{part.label}</span>
            </div>
          </Fragment>
        ))}
      </div>
    </div>
  );
}

export function IllosBookingCard({
  title = "Intro call",
  description = "Let's have a quick introductory conversation to understand what you're building, the challenges you're looking to solve, and the goals you want to achieve. I'll walk you through how I can contribute, share relevant experience, and explore how we can work together to bring your ideas to life. Once the call is scheduled, you'll receive a confirmation email with the meeting invitation and joining details.",
  duration = 30,
  startDate,
  getTimes = sampleTimes,
  defaultTime,
  onConfirm,
  accent,
  className,
}: IllosBookingCardProps) {
  const uid = useId();
  const [now] = useState(() => new Date());
  const earliest = startOfDay(startDate ?? addDays(now, 1));

  const timesOn = (day: Date) => (day < earliest ? [] : getTimes(day).filter((t) => at(day, t) > now));

  const firstOpen = (from: Date) => {
    for (let i = 0; i < 60; i++) {
      const d = addDays(from, i);
      if (d >= earliest && timesOn(d).length) return d;
    }
    return from;
  };

  const [day, setDay] = useState(() => firstOpen(earliest));
  const [week, setWeek] = useState(() => mondayOf(day));

  const [calOpen, setCalOpen] = useState(false);
  const [view, setView] = useState(() => new Date(day.getFullYear(), day.getMonth(), 1));
  const calRef = useRef<HTMLDivElement>(null);
  const [time, setTime] = useState<string | null>(() =>
    defaultTime && timesOn(day).includes(defaultTime) ? defaultTime : null,
  );
  const [state, setState] = useState<"picking" | "booking" | "booked" | "failed">("picking");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [trap, setTrap] = useState("");
  const [attempted, setAttempted] = useState(false);

  const [touched, setTouched] = useState({ name: false, email: false });
  const doneRef = useRef<HTMLHeadingElement>(null);
  const confirmRef = useRef<HTMLButtonElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  const times = timesOn(day);
  const slots = day < earliest ? [] : getTimes(day);
  const days = Array.from({ length: 7 }, (_, i) => addDays(week, i));
  const canGoBack = week.getTime() > mondayOf(earliest).getTime();

  const lead = (view.getDay() + 6) % 7;
  const monthDays = Array.from(
    { length: new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate() },
    (_, i) => addDays(view, i),
  );
  const canViewBack = view.getTime() > new Date(earliest.getFullYear(), earliest.getMonth(), 1).getTime();

  useEffect(() => {
    if (!calOpen) return;
    const onDown = (e: MouseEvent) => {
      if (!calRef.current?.contains(e.target as Node)) setCalOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setCalOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [calOpen]);

  const pickDate = (d: Date) => {
    setDay(d);
    setWeek(mondayOf(d));
    setTime(null);
    setCalOpen(false);
  };

  const nameError = checkName(name);
  const emailError = checkEmail(email);

  const showNameError = (attempted || touched.name) && !!nameError;
  const showEmailError = (attempted || touched.email) && !!emailError;
  const ready = !!time && !nameError && !emailError;

  const showWeek = (n: number) => {
    const next = addDays(week, n * 7);
    const open = firstOpen(next < earliest ? earliest : next);
    setWeek(next);
    setDay(mondayOf(open).getTime() === next.getTime() ? open : next);
    setTime(null);
  };

  const confirm = async () => {
    if (!time) return;
    setAttempted(true);
    if (nameError) return nameRef.current?.focus();
    if (emailError) return emailRef.current?.focus();
    setState("booking");
    try {
      const contact = { name: name.trim(), email: email.trim() };
      await (trap ? Promise.resolve() : onConfirm ? onConfirm(at(day, time), contact) : new Promise((r) => setTimeout(r, 700)));
      setState("booked");
      requestAnimationFrame(() => doneRef.current?.focus());
    } catch {
      setState("failed");
    }
  };

  const booked = state === "booked";
  const end = time ? new Date(at(day, time).getTime() + duration * 6e4) : null;

  return (
    <section
      aria-labelledby={`${uid}-title`}
      className={cx(
        "grid w-full max-w-[920px] gap-2 rounded-[22px] bg-card p-2 text-card-foreground shadow-[0_0_0_1px_color-mix(in_oklab,var(--foreground)_8%,transparent),0_1px_2px_rgb(0_0_0/0.04),0_16px_40px_-20px_rgb(0_0_0/0.18)] [--illos-accent:var(--primary)] md:grid-cols-[minmax(0,0.92fr)_minmax(0,1fr)]",
        className,
      )}
      style={accent ? ({ "--illos-accent": accent } as CSSProperties) : undefined}
    >
      <div className="flex flex-col">
        <div
          className="relative isolate grid place-items-center overflow-hidden rounded-[14px] p-[4%]"
          style={WELL}
        >
          <IllosArt svg={BOOKING_SVG} className="w-full max-w-[440px]" />
        </div>
        <div className="flex flex-col gap-4 px-3 pt-5 pb-3 md:px-4">
          <div className="flex flex-col gap-1.5">
            <h2 id={`${uid}-title`} className="text-lg font-medium tracking-tight text-foreground">
              {title}
            </h2>
            <p className="text-sm leading-relaxed text-pretty text-muted-foreground">{description}</p>
          </div>
          <ul className="flex flex-wrap gap-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2 rounded-full border border-border px-3 py-1">
              <Icon>
                <circle cx="12" cy="12" r="10" />
                <path d="M12 8V12L14 14" />
              </Icon>
              {duration} min
            </li>
            <li className="flex items-center gap-2 rounded-full border border-border px-3 py-1">
              <Icon>
                <path d="M2 11C2 7.70017 2 6.05025 3.02513 5.02513C4.05025 4 5.70017 4 9 4H10C13.2998 4 14.9497 4 15.9749 5.02513C17 6.05025 17 7.70017 17 11V13C17 16.2998 17 17.9497 15.9749 18.9749C14.9497 20 13.2998 20 10 20H9C5.70017 20 4.05025 20 3.02513 18.9749C2 17.9497 2 16.2998 2 13V11Z" />
                <path d="M17 8.90585L17.1259 8.80196C19.2417 7.05623 20.2996 6.18336 21.1498 6.60482C22 7.02628 22 8.42355 22 11.2181V12.7819C22 15.5765 22 16.9737 21.1498 17.3952C20.2996 17.8166 19.2417 16.9438 17.1259 15.198L17 15.0941" />
              </Icon>
              Video call
            </li>
          </ul>
          <div className="mt-2 flex items-center justify-end gap-3 text-foreground">
            <span aria-hidden="true" className="text-2xl leading-none">-</span>
            <Signature className="h-auto w-[240px] max-w-[80%]" />
          </div>
        </div>
      </div>

      <div className="grid [grid-template-areas:'step']">
        <div
          inert={booked || state === "booking"}
          className={cx(
            "flex flex-col gap-5 px-3 pt-4 pb-1 transition-[opacity,translate] duration-200 ease-out [grid-area:step] motion-reduce:transition-none md:px-4 md:pt-5",
            booked && "invisible -translate-y-1 opacity-0",
          )}
        >
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-3">
              <h3 id={`${uid}-month`} className="text-sm font-medium text-foreground">
                {monthYear.format(days[3])}
              </h3>
              <div className="flex items-center gap-1">
                <div ref={calRef} className="relative">
                  <NavButton
                    label="Open calendar"
                    expanded={calOpen}
                    onClick={() => {
                      setView(new Date(day.getFullYear(), day.getMonth(), 1));
                      setCalOpen((o) => !o);
                    }}
                  >
                    <path d="M16 2V6M8 2V6" />
                    <path d="M3 10H21" />
                    <path d="M13 4H11C7.22876 4 5.34315 4 4.17157 5.17157C3 6.34315 3 8.22876 3 12V14C3 17.7712 3 19.6569 4.17157 20.8284C5.34315 22 7.22876 22 11 22H13C16.7712 22 18.6569 22 19.8284 20.8284C21 19.6569 21 17.7712 21 14V12C21 8.22876 21 6.34315 19.8284 5.17157C18.6569 4 16.7712 4 13 4Z" />
                  </NavButton>
                  {calOpen && (
                    <div
                      role="dialog"
                      aria-label="Choose a date"
                      className="absolute top-full right-0 z-30 mt-2 w-[19rem] max-w-[calc(100vw-3rem)] rounded-[14px] bg-card p-3 text-card-foreground shadow-[0_0_0_1px_color-mix(in_oklab,var(--foreground)_10%,transparent),0_16px_40px_-12px_rgb(0_0_0/0.25)]"
                    >
                      <div className="mb-2 flex items-center justify-between">
                        <span className="pl-1 text-sm font-medium text-foreground">{monthYear.format(view)}</span>
                        <div className="flex items-center">
                          <NavButton
                            label="Previous month"
                            disabled={!canViewBack}
                            onClick={() => setView(new Date(view.getFullYear(), view.getMonth() - 1, 1))}
                          >
                            <path d="M15 18C15 18 9.00001 13.5811 9 12C8.99999 10.4188 15 6 15 6" />
                          </NavButton>
                          <NavButton
                            label="Next month"
                            onClick={() => setView(new Date(view.getFullYear(), view.getMonth() + 1, 1))}
                          >
                            <path d="M9.00005 18C9.00005 18 15 13.5811 15 12C15 10.4188 9 6 9 6" />
                          </NavButton>
                        </div>
                      </div>
                      <div aria-hidden="true" className="grid grid-cols-7 text-center text-xs text-muted-foreground">
                        {Array.from({ length: 7 }, (_, i) => (
                          <span key={i}>{weekday.format(addDays(mondayOf(view), i)).slice(0, 2)}</span>
                        ))}
                      </div>
                      <div className="mt-1 grid grid-cols-7 gap-0.5">
                        {Array.from({ length: lead }, (_, i) => (
                          <span key={`gap-${i}`} aria-hidden="true" />
                        ))}
                        {monthDays.map((d) => {
                          const open = timesOn(d).length > 0;
                          const picked = d.getTime() === day.getTime();
                          return (
                            <button
                              key={d.getTime()}
                              type="button"
                              disabled={!open}
                              aria-label={long.format(d)}
                              aria-pressed={picked}
                              onClick={() => pickDate(d)}
                              className={cx(
                                "grid h-9 place-items-center rounded-[8px] text-sm tabular-nums outline-offset-2 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring",
                                picked
                                  ? PICKED
                                  : open
                                    ? "cursor-pointer text-foreground hover:bg-muted"
                                    : "cursor-not-allowed text-muted-foreground opacity-40",
                              )}
                            >
                              {d.getDate()}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
                <NavButton label="Previous week" disabled={!canGoBack} onClick={() => showWeek(-1)}>
                  <path d="M15 18C15 18 9.00001 13.5811 9 12C8.99999 10.4188 15 6 15 6" />
                </NavButton>
                <NavButton label="Next week" onClick={() => showWeek(1)}>
                  <path d="M9.00005 18C9.00005 18 15 13.5811 15 12C15 10.4188 9 6 9 6" />
                </NavButton>
              </div>
            </div>
            <div role="radiogroup" aria-labelledby={`${uid}-month`} className="grid grid-cols-7 gap-1">
              {days.map((d) => {
                const open = timesOn(d).length > 0;
                const picked = d.getTime() === day.getTime();
                return (
                  <label
                    key={d.getTime()}
                    className={cx(
                      "relative flex h-14 flex-col items-center justify-center gap-0.5 rounded-[10px] text-sm tabular-nums transition-[background-color,box-shadow] duration-150 ease-out has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring",
                      picked
                        ? PICKED
                        : open
                          ? "cursor-pointer text-foreground hover:bg-muted"
                          : "cursor-not-allowed text-muted-foreground opacity-40",
                    )}
                  >
                    <input
                      type="radio"
                      name={`${uid}-day`}
                      className="sr-only"
                      checked={picked}
                      disabled={!open}
                      aria-label={long.format(d)}
                      onChange={() => {
                        setDay(d);
                        setTime(null);
                      }}
                    />
                    <span className={cx("text-xs", open && !picked && "text-muted-foreground")}>
                      {weekday.format(d)}
                    </span>
                    <span className="font-medium">{d.getDate()}</span>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <p id={`${uid}-times`} className="text-sm text-muted-foreground">
              <span className="font-medium text-foreground">{short.format(day)}</span>
              {times.length ? `, ${times.length} times free` : ", no times free"}
            </p>
            <div role="radiogroup" aria-labelledby={`${uid}-times`} className={SLOT_GRID}>
              {slots.map((t) => {
                const free = times.includes(t);
                return (
                <label
                  key={t}
                  className={cx(
                    "flex h-10 items-center justify-center gap-1.5 rounded-[10px] text-sm font-medium tabular-nums transition-[background-color,box-shadow] duration-150 ease-out has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring",
                    !free
                      ? "cursor-not-allowed text-muted-foreground line-through opacity-40 shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--foreground)_12%,transparent)]"
                      : time === t
                        ? PICKED
                        : "cursor-pointer text-foreground shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--foreground)_12%,transparent)] hover:bg-muted",
                  )}
                >
                  <input
                    type="radio"
                    name={`${uid}-time`}
                    className="sr-only"
                    disabled={!free}
                    checked={time === t}
                    onChange={() => {
                      setTime(t);
                      setState("picking");
                    }}
                  />
                  {free && time === t && (
                    <Icon className="size-3.5">
                      <path d="M5 14L8.5 17.5L19 6.5" />
                    </Icon>
                  )}
                  <span className={free && time === t ? "font-semibold" : undefined}>{clock.format(at(day, t))}</span>
                </label>
                );
              })}
            </div>
            {!times.length && <p className="text-sm text-muted-foreground">Try another day or the next week.</p>}
          </div>

          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            value={trap}
            onChange={(e) => setTrap(e.target.value)}
            className="absolute -left-[9999px] h-0 w-0 opacity-0"
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor={`${uid}-name`} className="text-xs font-medium text-foreground">
                Your name
              </label>
              <input
                ref={nameRef}
                id={`${uid}-name`}
                type="text"
                autoComplete="name"
                maxLength={80}
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, name: true }))}
                aria-invalid={showNameError}
                aria-describedby={showNameError ? `${uid}-name-err` : undefined}
                className={FIELD}
              />
              {showNameError && (
                <p id={`${uid}-name-err`} className="text-xs text-destructive">
                  {nameError}
                </p>
              )}
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor={`${uid}-email`} className="text-xs font-medium text-foreground">
                Email address
              </label>
              <input
                ref={emailRef}
                id={`${uid}-email`}
                type="email"
                autoComplete="email"
                inputMode="email"
                placeholder="you@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                aria-invalid={showEmailError}
                aria-describedby={showEmailError ? `${uid}-email-err` : undefined}
                className={FIELD}
              />
              {showEmailError && (
                <p id={`${uid}-email-err`} className="text-xs text-destructive">
                  {emailError}
                </p>
              )}
            </div>
          </div>

          <div className="mt-auto flex flex-col gap-2.5 pb-2">
            <button
              ref={confirmRef}
              type="button"
              onClick={confirm}
              disabled={!ready || state === "booking"}
              className="inline-flex h-10 w-full cursor-pointer items-center justify-center rounded-[10px] bg-primary px-4 text-sm font-medium text-primary-foreground transition-[background-color,opacity,transform] duration-150 ease-out outline-offset-2 hover:bg-[color-mix(in_oklab,var(--primary)_90%,transparent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100"
            >
              {state === "booking"
                ? "Sending…"
                : time
                  ? `Request ${short.format(day)}, ${clock.format(at(day, time))}`
                  : "Pick a time"}
            </button>
            {state === "failed" ? (
              <p role="alert" className="text-center text-xs text-foreground">
                Couldn’t book that time. Wait a minute and try again, or pick another.
              </p>
            ) : (
              <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
                <Icon className="size-3.5">
                  <path d="M12.5 19L12.5 22" />
                  <path d="M10.5 22H14.5" />
                  <circle cx="7" cy="7" r="7" transform="matrix(-1 0 0 1 20.5 2)" />
                  <path d="M6.5 2C4.64864 3.79995 3.5 6.3082 3.5 9.08251C3.5 14.5598 7.97715 19 13.5 19C16.2255 19 18.6962 17.9187 20.5 16.165" />
                </Icon>
                Times in your time zone{zone() ? `, ${zone()}` : ""}
              </p>
            )}
          </div>
        </div>

        <div
          inert={!booked}
          className={cx(
            "flex flex-col items-start justify-center gap-5 px-3 py-8 transition-[opacity,translate] duration-200 ease-out [grid-area:step] motion-reduce:transition-none md:px-6",
            !booked && "invisible translate-y-1 opacity-0",
          )}
        >
          <span className="grid size-11 place-items-center rounded-xl bg-[color-mix(in_oklab,var(--illos-accent)_14%,var(--card))] text-[var(--illos-accent)] shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--illos-accent)_35%,transparent)]">
            <Icon className="size-5">
              <path d="M16 2V6M8 2V6" />
              <path d="M3 10H21" />
              <path d="M21 14V12C21 8.22876 21 6.34315 19.8284 5.17157C18.6569 4 16.7712 4 13 4H11C7.22876 4 5.34315 4 4.17157 5.17157C3 6.34315 3 8.22876 3 12V14C3 17.7712 3 19.6569 4.17157 20.8284C5.34315 22 7.22876 22 11 22H12" />
              <path d="M15 20.3333C15 20.3333 15.875 20.3333 16.75 22C16.75 22 19.5294 17.8333 22 17" />
            </Icon>
          </span>
          <div className="flex flex-col gap-1.5">
            <h3 ref={doneRef} tabIndex={-1} className="text-lg font-medium tracking-tight text-foreground outline-none">
              Call booked
            </h3>
            {time && end && (
              <p className="text-sm leading-relaxed text-muted-foreground">
                <span className="text-foreground">{long.format(day)}</span>, {clock.format(at(day, time))} to{" "}
                {clock.format(end)}. The calendar invite with the meeting link is in your inbox.
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={() => {
              setState("picking");
              requestAnimationFrame(() => confirmRef.current?.focus());
            }}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-[10px] px-3 text-sm font-medium text-foreground shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--foreground)_14%,transparent)] transition-[background-color,transform] duration-150 ease-out outline-offset-2 hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring active:scale-[0.97]"
          >
            Change time
          </button>
          {booked && time && <Countdown target={at(day, time)} />}
        </div>
      </div>
    </section>
  );
}


function NavButton({
  label,
  disabled,
  expanded,
  onClick,
  children,
}: {
  label: string;
  disabled?: boolean;
  expanded?: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-expanded={expanded}
      aria-haspopup={expanded === undefined ? undefined : "dialog"}
      disabled={disabled}
      onClick={onClick}
      className="grid size-10 cursor-pointer place-items-center rounded-[10px] text-foreground transition-[background-color,transform] duration-150 ease-out outline-offset-2 hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring active:scale-[0.96] disabled:cursor-default disabled:text-[color-mix(in_oklab,var(--muted-foreground)_50%,transparent)] disabled:hover:bg-transparent disabled:active:scale-100"
    >
      <Icon>{children}</Icon>
    </button>
  );
}

function Icon({ children, className = "size-4" }: { children: ReactNode; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  );
}

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.5 0 0 0 0 0.5 0 0 0 0 0.5 0 0 0 0.2 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

const mix = (c: string, p: number) => `color-mix(in oklab, ${c} ${p}%, var(--card))`;

const WELL: CSSProperties = {
  backgroundImage: [
    GRAIN,
    `radial-gradient(65% 70% at 88% 10%, ${mix("var(--illos-accent)", 36)}, transparent 72%)`,
    `radial-gradient(55% 60% at 8% 96%, ${mix("var(--illos-accent)", 24)}, transparent 70%)`,
    `radial-gradient(50% 55% at 18% 14%, var(--card), transparent 72%)`,
    `linear-gradient(200deg, ${mix("var(--illos-accent)", 16)}, ${mix("var(--illos-accent)", 6)})`,
  ].join(","),
};

const ROLES =
  "[--illos-ground:var(--card)] [--illos-ink:var(--card-foreground)] [--illos-if-raised:var(--card)] [--illos-if-surface:color-mix(in_oklab,var(--foreground)_4%,var(--card))] [--illos-if-line:color-mix(in_oklab,var(--foreground)_16%,var(--card))] [--illos-if-muted:color-mix(in_oklab,var(--muted-foreground)_80%,var(--card))] [--illos-if-bar:color-mix(in_oklab,var(--foreground)_9%,var(--card))] [--illos-if-cursor:var(--card)] [--illos-if-cursor-edge:var(--foreground)]";

const IllosArt = memo(function IllosArt({ svg, className }: { svg: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = ref.current;
    if (!host) return;

    const io = new IntersectionObserver(
      ([e]) => host.style.setProperty("--illos-play", e.isIntersecting ? "running" : "paused"),
      { threshold: 0.25 },
    );
    io.observe(host);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cx(
        "pointer-events-none select-none [--illos-play:paused] [&>svg]:block [&>svg]:h-auto [&>svg]:w-full",
        ROLES,
        className,
      )}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
});
