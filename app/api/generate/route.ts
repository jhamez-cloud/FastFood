import {streamText} from 'ai'
import { catalog } from '@/lib/catalog'

export async function POST(req:Request) {
    const {prompt} = await req.json()

    const systemPrompt = catalog.prompt()

    const result = streamText({
        model:'deepseek/deepseek-v3',
        system: systemPrompt,
        prompt
    })

    return result.toTextStreamResponse()
}