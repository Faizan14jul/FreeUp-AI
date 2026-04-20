import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

// ======================
// GET: Fetch niches & workflows
// ======================
export async function GET() {
  try {
    // Fetch niches (no conversion needed - already camelCase compatible)
    const nichesResponse = await supabase.from('niches').select('*').order('name');
    
    // Fetch workflows
    const workflowsResponse = await supabase
      .from('workflows')
      .select('*')
      .order('created_at', { ascending: false });

    const niches = nichesResponse.data || [];
    
    // ✅ snake_case ko camelCase mein convert karo frontend ke liye
    const workflows = (workflowsResponse.data || []).map((w: any) => ({
      id: w.id,
      title: w.title,
      slug: w.slug,
      nicheId: w.niche_id,        // niche_id → nicheId
      description: w.description,
      thumbnail: w.thumbnail,
      tools: w.tools,
      steps: w.steps,
      prompt: w.prompt,
      exampleInput: w.example_input,  // example_input → exampleInput
      exampleOutput: w.example_output, // example_output → exampleOutput
      tips: w.tips,
      published: w.published,
      createdAt: w.created_at,    // created_at → createdAt
      views: w.views
    }));

    if (nichesResponse.error) console.error('Niches error:', nichesResponse.error);
    if (workflowsResponse.error) console.error('Workflows error:', workflowsResponse.error);

    return NextResponse.json({
      niches: niches,
      workflows: workflows
    });
  } catch (error) {
    console.error('GET error:', error);
    return NextResponse.json({ error: 'Failed to fetch data' }, { status: 500 });
  }
}

// ======================
// POST: Handle admin actions
// ======================
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action } = body;

    // ✅ Add Niche
    if (action === 'addNiche') {
  const { niche } = body;
  
  // ✅ Next sequential ID calculate karo
  const { data: existingNiches } = await supabase
    .from('niches')
    .select('id')
    .order('id', { ascending: false })
    .limit(1);
  
  let nextId = '6'; // Default agar koi niche nahi hai
  if (existingNiches && existingNiches.length > 0) {
    const maxId = parseInt(existingNiches[0].id) || 0;
    nextId = (maxId + 1).toString();
  }
  
  const { data, error } = await supabase
    .from('niches')
    .insert([{
      id: nextId,  // ✅ Sequential ID
      name: niche.name,
      slug: niche.slug || niche.name.toLowerCase().replace(/\s+/g, '-'),
      color: niche.color || '#6B7280',
      icon: niche.icon || '📌'
    }])
    .select()
    .single();

  if (error) {
    console.error('Add niche error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ success: true, niche: data });
}

    // ✅ Delete Niche
    if (action === 'deleteNiche') {
      const { error } = await supabase
        .from('niches')
        .delete()
        .eq('id', body.id);

      if (error) {
        console.error('Delete niche error:', error);
        return NextResponse.json({ error: error.message }, { status: 500 });
      }
      return NextResponse.json({ success: true });
    }

    // ✅ Add Workflow
if (action === 'addWorkflow') {
  const { workflow } = body;
  
  // ✅ Unique slug generate karo
  let baseSlug = workflow.slug || workflow.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  let finalSlug = baseSlug;
  let counter = 1;
  
  // Check karo ke slug already exist to nahi karta
  while (counter < 100) {
    const { data: existing } = await supabase
      .from('workflows')
      .select('slug')
      .eq('slug', finalSlug)
      .single();
    
    if (!existing) break; // Slug available hai
    
    // Agar exist karta hai, to number append karo
    finalSlug = `${baseSlug}-${counter}`;
    counter++;
  }
  
  // ✅ camelCase ko snake_case mein convert karo
  const workflowForDb = {
    id: workflow.id || Date.now().toString(),
    title: workflow.title,
    slug: finalSlug,  // ✅ Ab unique hoga
    niche_id: workflow.nicheId,
    description: workflow.description,
    thumbnail: workflow.thumbnail,
    tools: workflow.tools,
    steps: workflow.steps,
    prompt: workflow.prompt,
    example_input: workflow.exampleInput,
    example_output: workflow.exampleOutput,
    tips: workflow.tips,
    published: workflow.published,
    created_at: workflow.createdAt || new Date().toISOString().split('T')[0],
    views: workflow.views || 0
  };
  
  const { data, error } = await supabase
    .from('workflows')
    .insert([workflowForDb])
    .select()
    .single();

  if (error) {
    console.error('Add workflow error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ success: true, workflow: data });
}
  // ✅ Update Workflow
if (action === 'updateWorkflow') {
  const { workflow } = body;
  
  console.log('📝 Updating workflow:', workflow.id, 'with nicheId:', workflow.nicheId);
  
  // ✅ camelCase ko snake_case mein convert karo
  const workflowForDb: any = {
    title: workflow.title,
    slug: workflow.slug,
    description: workflow.description,
    thumbnail: workflow.thumbnail,
    tools: workflow.tools,
    steps: workflow.steps,
    prompt: workflow.prompt,
    example_input: workflow.exampleInput,
    example_output: workflow.exampleOutput,
    tips: workflow.tips,
    published: workflow.published,
  };
  
  // ✅ niche_id ko explicitly add karo (agar exist karta hai)
  if (workflow.nicheId) {
    workflowForDb.niche_id = workflow.nicheId;
    console.log('✅ Adding niche_id:', workflow.nicheId);
  } else {
    console.error('❌ nicheId is missing!', workflow);
  }
  
  const { data, error } = await supabase
    .from('workflows')
    .update(workflowForDb)
    .eq('id', workflow.id)
    .select()
    .single();

  if (error) {
    console.error('❌ Update workflow error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  
  console.log('✅ Workflow updated:', data);
  return NextResponse.json({ success: true, workflow: data });
}

    // ✅ Delete Workflow
    if (action === 'deleteWorkflow') {
      const { error } = await supabase
        .from('workflows')
        .delete()
        .eq('id', body.id);

      if (error) {
        console.error('Delete workflow error:', error);
        return NextResponse.json({ error: error.message }, { status: 500 });
      }
      return NextResponse.json({ success: true });
    }

    // ✅ Toggle Publish
    if (action === 'togglePublish') {
      const { data: existingData, error: fetchError } = await supabase
        .from('workflows')
        .select('published')
        .eq('id', body.id)
        .single();

      if (fetchError) {
        console.error('Toggle publish fetch error:', fetchError);
        return NextResponse.json({ error: fetchError.message }, { status: 500 });
      }

      const newStatus = !existingData.published;
      const { error: updateError } = await supabase
        .from('workflows')
        .update({ published: newStatus })
        .eq('id', body.id);

      if (updateError) {
        console.error('Toggle publish update error:', updateError);
        return NextResponse.json({ error: updateError.message }, { status: 500 });
      }

      return NextResponse.json({ success: true, published: newStatus });
    }

    // ✅ Get Stats
    if (action === 'getStats') {
      const workflowsCount = await supabase
        .from('workflows')
        .select('*', { count: 'exact', head: true });

      const publishedCount = await supabase
        .from('workflows')
        .select('*', { count: 'exact', head: true })
        .eq('published', true);

      const visitsCount = await supabase
        .from('visits')
        .select('*', { count: 'exact', head: true });

      return NextResponse.json({
        totalWorkflows: workflowsCount.count || 0,
        totalPrompts: publishedCount.count || 0,
        totalVisitors: visitsCount.count || 0,
        recentVisits: []
      });
    }

    return NextResponse.json({ error: 'Unknown action' }, { status: 400 });

  } catch (error: any) {
    console.error('API POST error:', error);
    return NextResponse.json({ error: error.message || 'Internal server error' }, { status: 500 });
  }
}