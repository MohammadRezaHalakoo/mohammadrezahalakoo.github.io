import React from 'react';
import {renderToString} from 'react-dom/server';
import {McpSearchResults} from './McpSearchResults';
import {App} from './main';
export const renderPage=()=>renderToString(<App/>);

export const renderSearch=()=>renderToString(<McpSearchResults/>);
