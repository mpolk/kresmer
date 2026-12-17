<!-- **************************************************************************>
 *                            🕸 KresMer 🕸
 *       "Kreslennya Merezh" - network diagram editor and viewer
 *      Copyright (C) 2022-2026 Dmitriy Stepanenko. All Rights Reserved.
 * --------------------------------------------------------------------------
 *                      The main window tab pane
<*************************************************************************** -->

<script lang="ts">
    import { onMounted, ref } from 'vue';

    export default {
        name: "TabPane",
    }

    export interface ITabData {
        label: string;
        icon: string;
    }
</script>

<script setup lang="ts">

    /* const props =  */ defineProps<{
        pages: ITabData[];
        activePageIndex: number;
    }>();

    const divTabPane = ref<HTMLDivElement>()!;
    let height = 0;
    function getHeight() {return height}
 
    onMounted(() => {
        height = divTabPane.value!.clientHeight;
        document.body.style.paddingTop = height + "px";
    });

    defineEmits<{
        (e: 'tab-selected', pageIndex: number): void;
        (e: 'close', pageIndex: number): void;
    }>();

    defineExpose({getHeight});
</script>

<template>
    <ol ref="divTabPane" class="nav nav-tabs">
        <li v-for="(page, index) in pages" :key="page.label" class="nav-item">
            <span class="nav-link" :class="{active: activePageIndex === index}" 
                  style="user-select: none;"
                  @click.left="$emit('tab-selected', index)">
                <span class="material-symbols-outlined">{{ page.icon }}</span>
                <span style="display: inline-block;">
                    {{ page.label }}
                </span>
                <button type="button" class="btn-close ms-1" @click.stop="$emit('close', index)"></button>
            </span>
        </li>
    </ol>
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