import type {SceneKey} from './timing';

// On-screen cards (digits on screen, words in voiceover). `at` = frame inside the scene.
export type CardSpec = {at: number; duration: number; parts: string[]};

export const CARDS: Record<SceneKey, CardSpec[]> = {
  s1: [{at: 20, duration: 150, parts: ['বিয়ের ৩৮তম দিন', 'রাত ২:৫৮']}],
  s2: [{at: 30, duration: 150, parts: ['প্রথম ২৪ দিন', 'সব স্বাভাবিক']}],
  s3: [
    {at: 20, duration: 120, parts: ['দিন ২৫', 'পোড়া গন্ধ']},
    {at: 680, duration: 110, parts: ['রাত ২:৫৮']},
    {at: 2380, duration: 140, parts: ['টানা ৭ রাত']},
  ],
  s4: [{at: 20, duration: 1400, parts: ['৩টি দাগ', '৯ কেজি', '৫ জন ডাক্তার']}], // staged by Card (parts reveal one by one)
  s5: [
    {at: 20, duration: 150, parts: ['দিন ৩৮']},
    {at: 330, duration: 120, parts: ['দিন ৩৯']},
    {at: 1640, duration: 150, parts: ['৩ বছর', '২ মাস']},
  ],
  s6: [{at: 600, duration: 1500, parts: ['১টি রুমাল', '৭টি গিঁট', '২টি নাম']}],
};
