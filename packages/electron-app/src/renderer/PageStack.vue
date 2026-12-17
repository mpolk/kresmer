<!-- **************************************************************************>
 *                            🕸 KresMer 🕸
 *       "Kreslennya Merezh" - network diagram editor and viewer
 *      Copyright (C) 2022-2026 Dmitriy Stepanenko. All Rights Reserved.
 * --------------------------------------------------------------------------
 *                      The main window page stack
<*************************************************************************** -->

<script lang="ts">
    import { useTemplateRef } from 'vue';

    export default {
        name: "PageStack",
    }
</script>

<script setup lang="ts">

    const props = defineProps<{
        pages: unknown[];
        activePageIndex: number;
    }>();

    const pageRefs = useTemplateRef<HTMLDivElement[]>("pages")!;

    function getPageHtmlElement(index: number): HTMLDivElement 
    {
        return pageRefs.value![index];
    }//getPageHtmlElement
    
    function getActivePageHtmlElement(): HTMLDivElement 
    {
        return pageRefs.value![props.activePageIndex];
    }//getActivePageHtmlElement

    defineExpose({getActivePageHtmlElement, getPageHtmlElement});
</script>

<template>
    <div v-for="(page, index) in pages" :key="index" ref="pages"
         :style="{display: activePageIndex === index ? 'block' : 'none'}">
    </div>
</template>
