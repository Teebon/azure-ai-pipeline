import type { PipelineInput, PipelineResult } from "../../src/types.js";

type Equal<A,B> = (<T>() => T extends A ? 1 : 2) extends
  (<T>() => T extends B ? 1 : 2) ? true : false;
type Expect<T extends true> = T;

export type InputContract = Expect<Equal<PipelineInput, {
  title: string;
  specPrompt: string;
  sourceUrl?: string;
  sourceTitle?: string;
}>>;
export type ResultContract = Expect<Equal<PipelineResult, {
  title: string;
  notionPageId: string;
  sourceLinked: boolean;
  success: boolean;
}>>;

const minimal = {title:"Example", specPrompt:"Summarize"} satisfies PipelineInput;
const withSource = {...minimal, sourceUrl:"https://example.invalid", sourceTitle:"Sample"} satisfies PipelineInput;
const completed = {title:withSource.title, notionPageId:"local", sourceLinked:true, success:true} satisfies PipelineResult;
// @ts-expect-error missing required prompt
const noPrompt: PipelineInput = {title:"Example"};
// @ts-expect-error a number is not a URL
const badSource: PipelineInput = {...minimal, sourceUrl:123};
// @ts-expect-error missing destination
const noPage: PipelineResult = {title:"Example", sourceLinked:false, success:false};
// @ts-expect-error string flags are ambiguous
const badSuccess: PipelineResult = {...completed, success:"false"};
// @ts-expect-error linkage is a boolean
const badLinked: PipelineResult = {...completed, sourceLinked:0};
