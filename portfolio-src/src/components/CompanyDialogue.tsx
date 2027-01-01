import {dialogues,type DialogueKind} from './company-dialogues';
export function CompanyDialogue({kind,lang,index,actorNames}:{kind:DialogueKind;lang:'fa'|'en';index:number;actorNames?:string[]}){
 const row=lang==='fa'?1:0,d=dialogues[kind][index%dialogues[kind].length];
 return <div className="office-dialogue" data-dialogue-kind={kind} data-dialogue-index={index}><small>{lang==='fa'?'گفت‌وگوی فرضی · نه داده واقعی':'Fictional dialogue · not real project data'}</small><strong>{d.topic[row]}</strong>{d.lines.map((l,i)=><p key={i}><b>{['meeting','recreation','rest'].includes(kind)&&actorNames?.length?actorNames[i%actorNames.length]||l.speaker[row]:l.speaker[row]}:</b> {l.text[row]}</p>)}</div>
}
