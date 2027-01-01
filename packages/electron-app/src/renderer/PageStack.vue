<!-- **************************************************************************>
 *                            🕸 KresMer 🕸
 *       "Kreslennya Merezh" - network diagram editor and viewer
 *      Copyright (C) 2022-2026 Dmitriy Stepanenko. All Rights Reserved.
 * --------------------------------------------------------------------------
 *                      The main window page stack
<*************************************************************************** -->

<script lang="ts">
    import { onMounted, ref, useTemplateRef } from 'vue';
    import type { Page } from './renderer-main';

    export default {
        name: "PageStack",
    }
</script>

<script setup lang="ts">

    /* const props = */ defineProps<{
        pages: Page[];
    }>();

    const pageRefs = useTemplateRef<HTMLDivElement[]>("pages")!;
    const activePageIndex = ref(0);

    function setActivePageIndex(index: number) {
        if (index >= 0 && index < pageRefs.value!.length) {
            activePageIndex.value = index;
        }//if
    }//setActivePageIndex

    function getPageHtmlElement(index: number): HTMLDivElement 
    {
        return pageRefs.value![index];
    }//getPageHtmlElement
    
    function getActivePageHtmlElement(): HTMLDivElement 
    {
        return pageRefs.value![activePageIndex.value];
    }//getActivePageHtmlElement

    const divTabPane = ref<HTMLDivElement>()!;
    let tabPaneHeight = 0;
    function getTabPaneHeight() {return tabPaneHeight}
 
    onMounted(() => {
        tabPaneHeight = divTabPane.value!.clientHeight;
        document.body.style.paddingTop = tabPaneHeight + "px";
    });

    function onTabSelected(newIndex: number) {
        if (newIndex !== activePageIndex.value) {
            activePageIndex.value = newIndex;
            // document.body.style.paddingTop = tabPaneHeight + "px";
            // getActivePageHtmlElement().scrollIntoView({behavior: "smooth"});
            emit('tab-selected', newIndex);
        }
    }//onTabSelected

    const emit = defineEmits<{
        (e: 'tab-selected', pageIndex: number): void;
        (e: 'close', pageIndex: number): void;
    }>();

    defineExpose({getActivePageHtmlElement, getPageHtmlElement, getTabPaneHeight, setActivePageIndex});
</script>

<template>
    <ol ref="divTabPane" class="nav nav-tabs" style="position: fixed; top: 0; width: 100%;">
        <li v-for="(page, index) in pages" :key="page.label" class="nav-item">
            <span class="nav-link" :class="{active: activePageIndex === index}" 
                  style="user-select: none;"
                  @click.left="onTabSelected(index)">
                <span class="material-symbols-outlined">{{ page.icon }}</span>
                <span style="display: inline-block;">
                    {{ page.label }}
                </span>
                <button type="button" class="btn-close ms-1" @click.stop="$emit('close', index)"></button>
            </span>
        </li>
    </ol>

    <div v-for="(page, index) in pages" :key="index" ref="pages"
         :style="{display: activePageIndex === index ? 'block' : 'none'}">
    </div>
</template>

<style scoped>
    .nav-tabs {
        background-color: rgb(247, 247, 247);
        --bs-nav-link-color: rgb(166, 166, 166);
        --bs-nav-tabs-link-active-color: rgb(120, 120, 120);
        --bs-nav-tabs-link-active-bg: white;
        --bs-nav-link-padding-x: 0.5rem;
        --bs-nav-link-padding-y: 0rem;
        --bs-nav-link-font-size: 0.8rem;

        .nav-item {
            .nav-link {
                cursor: pointer;
                &.active {
                    cursor: default;
                    .btn-close {
                        visibility: visible;
                    }
                }
                &:hover {
                    background-color: rgb(216, 216, 216);
                    color: rgb(92, 69, 49);
                    &.active {
                        color: var(--bs-nav-tabs-link-active-color);
                        background-color: var(--bs-nav-tabs-link-active-bg);
                    }
                    .btn-close {
                        visibility: visible;
                    }
                }

                .material-symbols-outlined {
                    display: inline-block; 
                    font-size: 1.2rem; 
                    margin-right: 0.5rem; 
                    vertical-align: middle;                
                }

                .btn-close {
                    display: inline-block;
                    padding: 0.1rem;
                    font-size: 0.5rem;
                    visibility: hidden;
                }
            }
        }
    }
</style>