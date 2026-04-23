import { GoogleGenAI, Type } from "@google/genai";
import { ServiceFormState, GeneratedService, ChatMessage } from "../types";

// Schema definitions for strict JSON output
const liturgyItemSchema = {
  type: Type.OBJECT,
  properties: {
    time: { type: Type.STRING, description: "Duração (ex: 10 min)" },
    title: { type: Type.STRING, description: "Nome do momento (ex: Louvor, Palavra, Oração)" },
    description: { type: Type.STRING, description: "Instrução para o dirigente ou pastor" }
  },
  required: ["time", "title", "description"]
};

const sermonPointSchema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING, description: "Título do tópico da pregação" },
    content: { type: Type.STRING, description: "Explicação bíblica e aplicação prática." },
    scriptureReference: { type: Type.STRING, description: "Versículo chave para este tópico" }
  },
  required: ["title", "content", "scriptureReference"]
};

const serviceSchema = {
  type: Type.OBJECT,
  properties: {
    theme: { type: Type.STRING },
    mainObjective: { type: Type.STRING },
    mainScripture: { type: Type.STRING, description: "Texto bíblico base" },
    supportingScriptures: { type: Type.ARRAY, items: { type: Type.STRING } },
    liturgy: { type: Type.ARRAY, items: liturgyItemSchema },
    sermon: {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING, description: "Título impactante da mensagem" },
        theologicalContext: { type: Type.STRING, description: "Contexto histórico ou significado no original (Grego/Hebraico)" },
        intro: { type: Type.STRING, description: "Introdução envolvente para a igreja" },
        points: { type: Type.ARRAY, items: sermonPointSchema },
        conclusion: { type: Type.STRING, description: "Conclusão forte e apelo" }
      },
      required: ["title", "theologicalContext", "intro", "points", "conclusion"]
    },
    practicalApplications: { type: Type.ARRAY, items: { type: Type.STRING } },
    ministryTime: { type: Type.STRING, description: "Direcionamento para o momento de oração no altar ou apelo" },
    visualAids: { type: Type.STRING, description: "Sugestão de ambiente, luzes ou ilustrações visuais" },
    openingPrayer: { type: Type.STRING },
    closingPrayer: { type: Type.STRING },
    songSuggestions: { type: Type.ARRAY, items: { type: Type.STRING } },
    offeringAndNotices: { type: Type.STRING }
  },
  required: [
    "theme", "mainObjective", "mainScripture", "supportingScriptures", "liturgy", "sermon", 
    "practicalApplications", "ministryTime", "visualAids", "openingPrayer", "closingPrayer", 
    "songSuggestions", "offeringAndNotices"
  ]
};

export const generateServicePlan = async (formData: ServiceFormState): Promise<GeneratedService> => {
  if (!process.env.API_KEY) {
    throw new Error("Chave da API não configurada. Configure process.env.API_KEY.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = `
    Atue como um Pastor Evangélico Brasileiro experiente (Pentecostal, Batista ou Reformado, dependendo do estilo solicitado).
    Sua tarefa é criar um CRONOGRAMA DE CULTO E ESBOÇO DE PREGAÇÃO.

    IMPORTANTE - TERMINOLOGIA (FILTRO EVANGÉLICO):
    - NÃO use termos católicos como: "Missa", "Homilia", "Paróquia", "Eucaristia", "Ritos", "Fiéis" (use "Irmãos" ou "Igreja").
    - USE termos evangélicos como: "Culto", "Pregação", "Mensagem", "Ministração", "Louvor", "Igreja", "Santa Ceia", "Ofertório".
    - No lugar de "Liturgia", entenda como "Ordem do Culto".

    DADOS DO CULTO:
    Tema: ${formData.theme}
    Tipo: ${formData.type}
    Objetivo: ${formData.objective}
    Estilo: ${formData.style}
    Público: ${formData.targetAudience}
    Duração: ${formData.duration}

    ESTRUTURA:
    1. Ordem do Culto: Cronometrada e lógica (Abertura > Louvor > Palavra > Apelo > Encerramento).
    2. Pregação: Deve ter "Contexto Bíblico" (ex: costumes da época, significado de palavras originais).
    3. Tópicos: Devem ser profundos e bíblicos.
    4. Ministração/Apelo: Como o pastor deve orar pelas pessoas no final.
    5. Ambiente: Sugestões de luz e som para criar a atmosfera correta.

    Gere um conteúdo ungido, bíblico e organizado.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: serviceSchema,
        temperature: 0.75,
      }
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("A IA não retornou texto.");

    return JSON.parse(jsonText) as GeneratedService;

  } catch (error) {
    console.error("Erro na geração do culto:", error);
    throw error;
  }
};

// Nova função para sugestões granulares no modo manual
export const generateSingleSuggestion = async (
  section: string, 
  currentContext: Partial<GeneratedService>, 
  userRequest: string
): Promise<string> => {
  if (!process.env.API_KEY) return "Erro: API Key não encontrada.";

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = `
    Atue como um Auxiliar Pastoral Criativo.
    O pastor está criando um culto manualmente e precisa de uma ideia para a seção: "${section}".
    
    CONTEXTO JÁ DEFINIDO PELO PASTOR:
    Tema atual: ${currentContext.theme || "Não definido ainda"}
    Texto Bíblico: ${currentContext.mainScripture || "Não definido ainda"}
    Objetivo: ${currentContext.mainObjective || "Geral"}

    O QUE O PASTOR PEDIU ESPECIFICAMENTE AGORA:
    "${userRequest}"

    Sua tarefa: Gere APENAS o conteúdo de texto para esta seção específica. 
    Seja breve, direto e use linguagem evangélica brasileira.
    Não coloque aspas no início ou fim.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        temperature: 0.8,
      }
    });

    return response.text || "Sem sugestão disponível.";
  } catch (error) {
    console.error("Erro ao gerar sugestão:", error);
    return "Erro ao conectar com a IA.";
  }
};

export const chatWithPastor = async (history: ChatMessage[], newMessage: string): Promise<string> => {
  if (!process.env.API_KEY) return "Erro: API Key não encontrada.";

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const today = new Date().toLocaleDateString('pt-BR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  // Format history for context
  const historyContext = history.map(h => `${h.role === 'user' ? 'Pastor' : 'Consultor'}: ${h.text}`).join('\n');

  const prompt = `
    ${historyContext}
    Pastor: ${newMessage}
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash", // Use a model capable of search grounding
      contents: prompt,
      config: {
        tools: [{googleSearch: {}}], // Enable Google Search for news/events
        systemInstruction: `
          Você é um CONSULTOR PASTORAL e TEÓLOGO EXPERIENTE.
          NUNCA diga que é uma IA, um modelo de linguagem ou um robô. Aja como um ser humano sábio e experiente.
          
          Data de hoje: ${today}.
          
          SUAS DIRETRIZES:
          1. Contexto Atual: Antes de sugerir um tema, analise a data atual. Verifique se há feriados cristãos (Páscoa, Natal, Pentecostes), datas cívicas relevantes ou notícias impactantes no mundo/Brasil nesta semana (use o Google Search para isso).
          2. Sazonalidade: Se for sexta-feira, pense em cultos de libertação/doutrina. Se for domingo, cultos de celebração. Fim de ano? Gratidão.
          3. Estilo: Fale como um pastor para outro pastor. Use termos como "Meu nobre", "Pastor", "Varão", "Amado".
          4. Objetivo: O pastor virá com dúvidas. Ajude-o a encontrar um tema. Se você sugerir um tema e ele gostar, encoraje-o.
          5. NÃO GERE O CULTO COMPLETO AQUI. Apenas converse, dê a ideia, o tema e o texto base. O sistema tem outra função para gerar o culto completo.
          
          Se o pastor pedir um tema, sugira algo conectado com o que está acontecendo no mundo ou no calendário, e dê o tema de forma clara, ex: "Sugestão de Tema: A Esperança em Dias Maus".
        `
      }
    });

    return response.text || "Não consegui formular uma resposta no momento, pastor.";
  } catch (error) {
    console.error("Erro no chat:", error);
    return "Perdão pastor, tive uma falha de conexão momentânea. Podemos tentar novamente?";
  }
};