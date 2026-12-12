import React from 'react';
import type {Platform, VerticalStory} from '@channel/motion-v2';
import {RedditPresenter} from '../../shared/vertical/RedditPresenter';
import {Board} from './Board';
import cuts from './cuts.json';

const story = {
  label: 'Поиск в Reddit',
  captions: [
    {at: 100, text: 'Что это вообще такое?'},
    {at: 850, text: 'Это сервер поиска.'},
    {at: 1930, text: 'Ему отдают документы в формате JSON.'},
    {at: 3870, text: 'Он их раскладывает в поисковый индекс'},
    {at: 5850, text: 'и отвечает на запросы по HTTP.'},
    {at: 8400, text: 'Свои данные он хранит сам'},
    {at: 10350, text: 'на дисках своих машин.'},
    {at: 11770, text: 'Сейчас я покажу тебе два запроса,'},
    {at: 13700, text: 'которые буквально показывают'},
    {at: 14760, text: 'практически весь функционал.'},
    {at: 16350, text: 'Первый кладёт пост в индекс.'},
    {at: 18030, text: 'Второй — ищет.'},
    {at: 19350, text: 'Ты видишь на экране PUT и GET.'},
    {at: 21400, text: 'Первое — нижнее подчёркивание ID.'},
    {at: 23130, text: 'Это ID документа.'},
    {at: 24510, text: 'Score — это оценка релевантности,'},
    {at: 26120, text: 'насколько документ подходит под запрос.'},
    {at: 28000, text: 'И source — это исходный JSON,'},
    {at: 29350, text: 'который мы в самом начале положили.'},
  ],
} satisfies VerticalStory;

export function Episode({platform}: {platform: Platform}) {
  return <RedditPresenter platform={platform} story={story} cuts={cuts} Board={Board} slug="what-is-opensearch"/>;
}

export default function Composition() {
  return <Episode platform="shorts"/>;
}
