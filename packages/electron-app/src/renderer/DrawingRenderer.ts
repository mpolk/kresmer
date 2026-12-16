/***************************************************************************\
 *                            🕸 KresMer 🕸
 *       "Kreslennya Merezh" - network diagram editor and viewer
 *      Copyright (C) 2022-2026 Dmitriy Stepanenko. All Rights Reserved.
 * -----------------------------------------------------------------------
 *                           Drawing Renderer
 ***************************************************************************/

import Kresmer, { 
    Position, KresmerException, KresmerParsingException,
    NetworkComponentController, NetworkComponent,
    NetworkLink, DrawingElement, Vertex,
    TransformMode, ConnectionPointProxy,
    kresmerPlugin,
    DrawingArea, AreaVertex,
    KresmerInitOptions,
} from 'kresmer';

export default class DrawingRenderer {
    constructor(mountPoint: string, options: KresmerInitOptions) {
        this.kresmer = new Kresmer(mountPoint, options);

        if (this.kresmer.backendConnection) {
            window.electronAPI.backendServerConnected();
        }//if
    }//ctor

    public readonly kresmer: Kresmer;
}//DrawingRenderer