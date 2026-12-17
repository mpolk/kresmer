/***************************************************************************\
 *                            🕸 KresMer 🕸
 *       "Kreslennya Merezh" - network diagram editor and viewer
 *      Copyright (C) 2022-2026 Dmitriy Stepanenko. All Rights Reserved.
 * -----------------------------------------------------------------------
 *                           Drawing Renderer
 ***************************************************************************/

import Kresmer, { KresmerInitOptions } from 'kresmer';

export default class DrawingRenderer {
    constructor(public readonly mountPoint: HTMLElement, options: KresmerInitOptions) {
        this.kresmer = new Kresmer(mountPoint, options);

        if (this.kresmer.backendConnection) {
            window.electronAPI.backendServerConnected();
        }//if
    }//ctor

    public readonly kresmer: Kresmer;
    public static readonly iconLigature = 'design_services';
}//DrawingRenderer