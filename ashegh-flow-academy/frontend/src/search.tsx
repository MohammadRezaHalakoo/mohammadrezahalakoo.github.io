import React from 'react';
import {hydrateRoot} from 'react-dom/client';
import {SearchResults} from './SearchResults';
import {validIndex} from './search-index';
import './search-results.css';
const host=document.getElementById('af-search-root'),raw=document.getElementById('af-search-index');
if(host&&raw){try{const index:unknown=JSON.parse(raw.textContent||'');if(!validIndex(index))throw Error('invalid title index');hydrateRoot(host,<SearchResults index={index}/>)}catch{const message=document.createElement('p');message.setAttribute('role','alert');message.textContent='Search index unavailable. فهرست جستجو در دسترس نیست.';host.replaceChildren(message)}}
