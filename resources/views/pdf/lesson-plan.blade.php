<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Lesson Plan</title>

    <style>
        body {
            font-family: "DejaVu Sans", sans-serif;
            font-size: 12px;
            line-height: 1.6;
            color: #111827;
        }

        h1 {
            text-align: center;
            font-size: 22px;
            margin-bottom: 4px;
        }

        h2 {
            font-size: 15px;
            margin-top: 24px;
            border-bottom: 2px solid #f36c42;
            padding-bottom: 4px;
        }

        h3 {
            font-size: 13px;
            margin-top: 16px;
        }

        .meta {
            text-align: center;
            font-size: 11px;
            margin-bottom: 20px;
            color: #444;
        }

        ul {
            padding-left: 18px;
        }

        li {
            margin-bottom: 6px;
        }

        .duration {
            color: #f36c42;
            font-weight: bold;
            font-size: 11px;
        }

        .note {
            background: #fff7ed;
            border-left: 4px solid #f36c42;
            padding: 8px;
            margin-top: 8px;
        }

        .footer {
            position: fixed;
            bottom: 10px;
            width: 100%;
            text-align: center;
            font-size: 10px;
            color: #999;
        }
    </style>
</head>

<body>

    {{-- HEADER --}}
    <h1>Lesson Plan: {{ $lesson['topic'] }}</h1>

    <div class="meta">
        {{ $lesson['subject']['name'] ?? '' }} |
        {{ $lesson['grade']['name'] ?? '' }} |
        {{ $lesson['board']['name'] ?? '' }} |
        {{ $lesson['duration_minutes'] ?? 0 }} minutes
    </div>

    {{-- OBJECTIVES --}}
    <h2>Learning Objectives</h2>
    <ul>
        @foreach(
            data_get(
                $lesson,
                'learning_standards.smart_learning_objectives.objects.ai_recommendations',
                []
            ) as $obj
        )
            <li>{{ html_entity_decode($obj) }}</li>
        @endforeach
    </ul>

    {{-- MATERIALS --}}
    <h2>Materials</h2>
    <ul>
        @foreach(
            data_get(
                $lesson,
                'alignment.materials_options.0.0.ai_recommendations',
                []
            ) as $material
        )
            <li>
                <strong>{{ $material['name'] }}</strong>
                – {{ html_entity_decode($material['description']) }}
            </li>
        @endforeach
    </ul>

    {{-- LESSON FLOW --}}
    <h2>Lesson Flow</h2>

    @foreach(data_get($lesson, 'content_generation', []) as $blockName => $block)
        <h3>{{ ucwords(str_replace('_', ' ', $blockName)) }}</h3>

        @foreach($block['components'] ?? [] as $component)
            <p>
                <strong>{{ $component['component_name'] }}</strong>
                <span class="duration">
                    ({{ $component['duration_minutes'] ?? 0 }} min)
                </span>
            </p>

            @if(!empty($component['implementation_script']))
                <p>
                    {{ html_entity_decode($component['implementation_script']) }}
                </p>
            @endif

            @if(!empty($component['formative_questions']))
                <strong>Formative Questions:</strong>
                <ul>
                    @foreach($component['formative_questions'] as $question)
                        <li>{{ html_entity_decode($question) }}</li>
                    @endforeach
                </ul>
            @endif

            @if(!empty($component['teacher_notes']))
                <div class="note">
                    <strong>Teacher Notes:</strong><br>
                    {{ html_entity_decode($component['teacher_notes']) }}
                </div>
            @endif
        @endforeach
    @endforeach

    <div class="footer">
        AI Generated Lesson Plan • {{ now()->format('d M Y') }}
    </div>

</body>
</html>
