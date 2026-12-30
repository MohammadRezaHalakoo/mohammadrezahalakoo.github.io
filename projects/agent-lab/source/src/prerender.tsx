import React from 'react';
import {renderToString} from 'react-dom/server';
import {AgentSearchResults} from './AgentSearchResults';
import {App} from './main';
export const renderPage=()=>renderToString(<App/>);

export const renderSearch=()=>renderToString(<AgentSearchResults/>);
