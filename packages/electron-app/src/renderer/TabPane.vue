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
</script>

<script setup lang="ts">
    /* const props =  */ defineProps<{
        pages: {tabLabel:string}[];
    }>();

    const divTabPane = ref<HTMLDivElement>()!;
    let height = 0;
    function getHeight() {return height}

    onMounted(() => {
        height = divTabPane.value!.clientHeight;
        document.body.style.paddingTop = height + "px";
    });

    defineExpose({getHeight});
</script>

<template>
    <ol ref="divTabPane" class="nav nav-tabs">
        <li v-for="page in pages" :key="page.tabLabel" class="nav-item">
            <a class="nav-link" href="#">{{ page.tabLabel }}</a>
        </li>
    </ol>
</template>

<style scoped>
    .nav-tabs {
        background-color: rgb(240, 240, 240);
        border: 0;
    }
    .nav-item {
        background-color: white;
        border: 0;
        &:hover {
            border: 0; outline: 0;
        }
    }
    .nav-link {
        color: rgb(120, 120, 120);
    }
</style>