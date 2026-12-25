/* Licensed source bundle. Notices: data-licenses.txt. */
(function(){
"use strict";
const modules={
"factory":function(module,exports,require){
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    Object.defineProperty(o, k2, { enumerable: true, get: function() { return m[k]; } });
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ModelFactory = void 0;
const ar = __importStar(require("armodels"));
const er = __importStar(require("ermodels"));
const ir = __importStar(require("irmodels"));
class ModelFactory {
    constructor() {
    }
    getModel(verb, model, region, attrs, sim = false) {
        if (ar[model]) {
            if (sim) {
                return new ar['hablar'](verb, region, {});
            }
            return new ar[model](verb, region, attrs);
        }
        if (er[model]) {
            if (sim) {
                return new er['temer'](verb, region, {});
            }
            return new er[model](verb, region, attrs);
        }
        if (ir[model]) {
            if (sim) {
                return new ir['partir'](verb, region, {});
            }
            return new ir[model](verb, region, attrs);
        }
        return undefined;
    }
    getModels() {
        const models = new Set(Object.keys(ar));
        Object.keys(er).forEach(m => models.add(m));
        Object.keys(ir).forEach(m => models.add(m));
        return Array.from(models);
    }
}
exports.ModelFactory = ModelFactory;

},
"armodels":function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.volcar = exports.vaciar = exports.tropezar = exports.sacar = exports.rozar = exports.regar = exports.pagar = exports.jugar = exports.forzar = exports.estar = exports.errar = exports.enraizar = exports.desosar = exports.desdar = exports.dar = exports.contar = exports.colgar = exports.cabrahigar = exports.avergonzar = exports.aunar = exports.andar = exports.aislar = exports.ahincar = exports.aguar = exports.engorar = exports.actuar = exports.acertar = exports.hablar = void 0;
const basemodel_1 = require("basemodel");
const stringutils_1 = require("stringutils");
const Array_6 = Array(6).fill('');
const caeIndicativoPreteritoIndefinido = (region) => {
    return ['uve',
        region !== 'formal' ? 'uviste' : 'uvo',
        'uvo',
        'uvimos',
        region !== 'castellano' ? 'uvieron' : 'uvisteis',
        'uvieron'];
};
const caeSubjuntivoPreteritoImperfectoRa = (region) => {
    return ['uviera',
        region !== 'formal' ? 'uvieras' : 'uviera',
        'uviera',
        'uviéramos',
        region !== 'castellano' ? 'uvieran' : 'uvierais',
        'uvieran'];
};
const caeSubjuntivoPreteritoImperfectoSe = (region) => {
    return caeSubjuntivoPreteritoImperfectoRa(region).map(d => d.replace('ra', 'se'));
};
const caeSubjuntivoFuturoImperfecto = (region) => {
    return caeSubjuntivoPreteritoImperfectoRa(region).map(d => d.replace('ra', 're'));
};
class hablar extends basemodel_1.BaseModel {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.desinences = this.initDesinences(region);
    }
    initDesinences(region) {
        return {
            Impersonal: {
                Infinitivo: !this.reflexive ? 'ar' : 'arse',
                Gerundio: !this.reflexive ? 'ando' : 'ándose',
                Participio: 'ado'
            },
            Indicativo: {
                Presente: ['o',
                    region !== 'voseo' ? (region !== 'formal' ? 'as' : 'a') : 'ás',
                    'a',
                    'amos',
                    region !== 'castellano' ? 'an' : 'áis',
                    'an'
                ],
                PreteritoImperfecto: ['aba',
                    region !== 'formal' ? 'abas' : 'aba',
                    'aba',
                    'ábamos',
                    region !== 'castellano' ? 'aban' : 'abais',
                    'aban'
                ],
                PreteritoIndefinido: ['é',
                    region !== 'formal' ? 'aste' : 'ó',
                    'ó',
                    'amos',
                    region !== 'castellano' ? 'aron' : 'asteis',
                    'aron'
                ],
                FuturoImperfecto: ['aré',
                    region !== 'formal' ? 'arás' : 'ará',
                    'ará',
                    'aremos',
                    region !== 'castellano' ? 'arán' : 'aréis',
                    'arán'
                ],
                CondicionalSimple: ['aría',
                    region !== 'formal' ? 'arías' : 'aría',
                    'aría',
                    'aríamos',
                    region !== 'castellano' ? 'arían' : 'aríais',
                    'arían']
            },
            Subjuntivo: {
                Presente: ['e',
                    region !== 'formal' ? 'es' : 'e',
                    'e',
                    'emos',
                    region !== 'castellano' ? 'en' : 'éis',
                    'en'
                ],
                PreteritoImperfectoRa: ['ara',
                    region !== 'formal' ? 'aras' : 'ara',
                    'ara',
                    'áramos',
                    region !== 'castellano' ? 'aran' : 'arais',
                    'aran'
                ],
                PreteritoImperfectoSe: ['ase',
                    region !== 'formal' ? 'ases' : 'ase',
                    'ase',
                    'ásemos',
                    region !== 'castellano' ? 'asen' : 'aseis',
                    'asen'
                ],
                FuturoImperfecto: ['are',
                    region !== 'formal' ? 'ares' : 'are',
                    'are',
                    'áremos',
                    region !== 'castellano' ? 'aren' : 'areis',
                    'aren'
                ]
            }
        };
    }
}
exports.hablar = hablar;
class acertar extends hablar {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/(.*)e/, '$1ie');
    }
    setParticipio() {
        super.setParticipio();
        const PR = this.attributes['PR'];
        if (PR) {
            const [expression, alteredStem] = PR.split('/');
            this.participioCompuesto = this.participioCompuesto.replace(expression, alteredStem);
            this.table.Impersonal.Participio = this.participioCompuesto;
        }
    }
    setIndicativoPresente() {
        this.setIndicativoPresentePattern125(this.alteredStem, this.alteredStem);
    }
    setSubjuntivoPresente() {
        this.setSubjuntivoPresentePattern0125(this.alteredStem);
    }
}
exports.acertar = acertar;
class actuar extends hablar {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/(.*)u/, '$1ú');
        if (typeof this.attributes['M'] !== 'undefined' && this.attributes['M'] === 'true') {
            if (region === 'voseo') {
                this.desinences.Indicativo.Presente[1] = 'as';
            }
            if (region === 'castellano') {
                this.desinences.Indicativo.Presente[4] = 'ais';
                this.desinences.Subjuntivo.Presente[4] = 'eis';
            }
            if (region === 'formal') {
                this.desinences.Indicativo.PreteritoIndefinido[1] = 'o';
            }
            this.desinences.Indicativo.PreteritoIndefinido[0] = 'e';
            this.desinences.Indicativo.PreteritoIndefinido[2] = 'o';
        }
    }
    setIndicativoPresente() {
        this.setIndicativoPresentePattern125(this.alteredStem, this.alteredStem);
    }
    setSubjuntivoPresente() {
        this.setSubjuntivoPresentePattern0125(this.alteredStem);
    }
}
exports.actuar = actuar;
class engorar extends hablar {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/or$/, 'üer');
    }
    setIndicativoPresente() {
        this.setIndicativoPresentePattern125(this.alteredStem, this.alteredStem);
    }
    setSubjuntivoPresente() {
        this.setSubjuntivoPresentePattern0125(this.alteredStem);
    }
}
exports.engorar = engorar;
class aguar extends hablar {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/u$/, 'ü');
    }
    setIndicativoPreteritoIndefinido() {
        this.setIndicativoPreteritoIndefinidoPattern0(this.alteredStem);
    }
    setSubjuntivoPresente() {
        this.setTable('Subjuntivo', 'Presente', Array_6.map(() => this.alteredStem));
    }
}
exports.aguar = aguar;
class ahincar extends hablar {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
    }
    setIndicativoPresente() {
        this.setIndicativoPresentePattern125(this.stem.replace(/i/, 'í'), this.stem.replace(/i/, 'í'));
    }
    setSubjuntivoPresente() {
        this.setSubjuntivoPresentePattern0125(this.stem.replace(/inc/, 'ínqu'), this.stem.replace(/c/, 'qu'));
    }
    setIndicativoPreteritoIndefinido() {
        this.setIndicativoPreteritoIndefinidoPattern0(this.stem.replace(/c/, 'qu'));
    }
}
exports.ahincar = ahincar;
class aislar extends hablar {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/i/, 'í');
    }
    setIndicativoPresente() {
        this.setIndicativoPresentePattern125(this.alteredStem, this.alteredStem);
    }
    setSubjuntivoPresente() {
        this.setSubjuntivoPresentePattern0125(this.alteredStem);
    }
}
exports.aislar = aislar;
class andar extends hablar {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.desinences.Indicativo.PreteritoIndefinido = caeIndicativoPreteritoIndefinido(region);
        this.desinences.Subjuntivo.PreteritoImperfectoRa = caeSubjuntivoPreteritoImperfectoRa(region);
        this.desinences.Subjuntivo.PreteritoImperfectoSe = caeSubjuntivoPreteritoImperfectoSe(region);
        this.desinences.Subjuntivo.FuturoImperfecto = caeSubjuntivoFuturoImperfecto(region);
    }
}
exports.andar = andar;
class aunar extends hablar {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/u/, 'ú');
    }
    setIndicativoPresente() {
        this.setIndicativoPresentePattern125(this.alteredStem, this.alteredStem);
    }
    setSubjuntivoPresente() {
        this.setSubjuntivoPresentePattern0125(this.alteredStem);
    }
}
exports.aunar = aunar;
class avergonzar extends hablar {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/o/, 'üe');
    }
    setIndicativoPresente() {
        this.setIndicativoPresentePattern125(this.alteredStem, this.alteredStem);
    }
    setIndicativoPreteritoIndefinido() {
        this.setIndicativoPreteritoIndefinidoPattern0(this.stem.replace(/z$/, 'c'));
    }
    setSubjuntivoPresente() {
        this.setSubjuntivoPresentePattern0125(this.stem.replace(/onz/, 'üenc'), this.stem.replace(/z$/, 'c'));
    }
}
exports.avergonzar = avergonzar;
class cabrahigar extends hablar {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/i/, 'í');
        this.desinences.Indicativo.PreteritoIndefinido[0] =
            `u${this.desinences.Indicativo.PreteritoIndefinido[0]}`;
        this.desinences.Subjuntivo.Presente =
            this.desinences.Subjuntivo.Presente.map(d => `u${d}`);
    }
    setIndicativoPresente() {
        this.setIndicativoPresentePattern125(this.alteredStem, this.alteredStem);
    }
    setSubjuntivoPresente() {
        this.setSubjuntivoPresentePattern0125(this.alteredStem);
    }
}
exports.cabrahigar = cabrahigar;
class colgar extends hablar {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/o/, 'ue');
        this.desinences.Indicativo.PreteritoIndefinido[0] =
            `u${this.desinences.Indicativo.PreteritoIndefinido[0]}`;
        this.desinences.Subjuntivo.Presente =
            this.desinences.Subjuntivo.Presente.map(d => `u${d}`);
    }
    setIndicativoPresente() {
        this.setIndicativoPresentePattern125(this.alteredStem, this.alteredStem);
    }
    setSubjuntivoPresente() {
        this.setSubjuntivoPresentePattern0125(this.alteredStem);
    }
}
exports.colgar = colgar;
class contar extends hablar {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/(.*)o/, (match, p1) => {
            if (p1.endsWith('g')) {
                return `${p1}üe`;
            }
            return `${p1}ue`;
        });
    }
    setIndicativoPresente() {
        this.setIndicativoPresentePattern125(this.alteredStem, this.alteredStem);
    }
    setSubjuntivoPresente() {
        this.setSubjuntivoPresentePattern0125(this.alteredStem);
    }
}
exports.contar = contar;
class dar extends hablar {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.desinences.Indicativo.Presente = ['oy',
            region !== 'formal' ? 'as' : 'a',
            'a',
            'amos',
            region !== 'castellano' ? 'an' : 'ais',
            'an'
        ];
        this.desinences.Indicativo.PreteritoIndefinido = ['i',
            region !== 'formal' ? 'iste' : 'io',
            'io',
            'imos',
            region !== 'castellano' ? 'ieron' : 'isteis',
            'ieron'
        ];
        this.desinences.Subjuntivo.Presente = ['é',
            region !== 'formal' ? 'es' : 'é',
            'é',
            'emos',
            region !== 'castellano' ? 'en' : 'eis',
            'en'
        ];
        this.desinences.Subjuntivo.PreteritoImperfectoRa = ['iera',
            region !== 'formal' ? 'ieras' : 'iera',
            'iera',
            'iéramos',
            region !== 'castellano' ? 'ieran' : 'ierais',
            'ieran'
        ];
        this.desinences.Subjuntivo.PreteritoImperfectoSe =
            this.desinences.Subjuntivo.PreteritoImperfectoRa.map(d => d.replace(/ra/, 'se'));
        this.desinences.Subjuntivo.FuturoImperfecto =
            this.desinences.Subjuntivo.PreteritoImperfectoRa.map(d => d.replace(/ra/, 're'));
    }
    setImperativoAfirmativo() {
        super.setImperativoAfirmativo();
        if (this.reflexive && this.region === 'formal') {
            this.table.Imperativo.Afirmativo[1] = stringutils_1.clearLastAccent(this.table.Imperativo.Afirmativo[1]);
        }
    }
}
exports.dar = dar;
class desdar extends dar {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.desinences.Indicativo.Presente = ['oy',
            region !== 'formal' ? 'ás' : 'á',
            'á',
            'amos',
            region !== 'castellano' ? 'án' : 'áis',
            'án'
        ];
        this.desinences.Indicativo.PreteritoIndefinido = ['í',
            region !== 'formal' ? 'iste' : 'ió',
            'ió',
            'imos',
            region !== 'castellano' ? 'ieron' : 'isteis',
            'ieron'
        ];
        this.desinences.Subjuntivo.Presente = ['é',
            region !== 'formal' ? 'és' : 'é',
            'é',
            'emos',
            region !== 'castellano' ? 'én' : 'éis',
            'én'
        ];
    }
}
exports.desdar = desdar;
class desosar extends hablar {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/o/, 'hue');
    }
    setIndicativoPresente() {
        this.setIndicativoPresentePattern125(this.alteredStem, this.alteredStem);
    }
    setSubjuntivoPresente() {
        this.setSubjuntivoPresentePattern0125(this.alteredStem);
    }
}
exports.desosar = desosar;
class enraizar extends hablar {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
    }
    setIndicativoPresente() {
        const alteredStem = this.stem.replace(/(.*)i/, '$1í');
        this.setIndicativoPresentePattern125(alteredStem, alteredStem);
    }
    setSubjuntivoPresente() {
        this.setSubjuntivoPresentePattern0125(this.stem.replace(/iz$/, 'íc'), this.stem.replace(/iz$/, 'ic'));
    }
    setIndicativoPreteritoIndefinido() {
        this.setIndicativoPreteritoIndefinidoPattern0(this.stem.replace(/z$/, 'c'));
    }
}
exports.enraizar = enraizar;
class errar extends hablar {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = `y${this.stem}`;
    }
    setIndicativoPresente() {
        this.setIndicativoPresentePattern125(this.alteredStem, this.alteredStem);
    }
    setSubjuntivoPresente() {
        this.setSubjuntivoPresentePattern0125(this.alteredStem);
    }
}
exports.errar = errar;
class estar extends hablar {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.desinences.Indicativo.Presente = [
            'oy',
            region !== 'formal' ? 'ás' : 'á',
            'á',
            'amos',
            region !== 'castellano' ? 'án' : 'áis',
            'án'
        ];
        this.desinences.Subjuntivo.Presente = [
            'é',
            region !== 'formal' ? 'és' : 'é',
            'é',
            'emos',
            region !== 'castellano' ? 'én' : 'éis',
            'én'
        ];
        this.desinences.Indicativo.PreteritoIndefinido = caeIndicativoPreteritoIndefinido(region);
        this.desinences.Subjuntivo.PreteritoImperfectoRa = caeSubjuntivoPreteritoImperfectoRa(region);
        this.desinences.Subjuntivo.PreteritoImperfectoSe = caeSubjuntivoPreteritoImperfectoSe(region);
        this.desinences.Subjuntivo.FuturoImperfecto = caeSubjuntivoFuturoImperfecto(region);
    }
    setImperativoAfirmativo() {
        super.setImperativoAfirmativo();
        if (this.reflexive) {
            switch (this.region) {
                default:
                    this.table.Imperativo.Afirmativo[4] = stringutils_1.clearLastAccent(this.table.Imperativo.Afirmativo[4]);
                case 'castellano':
                    this.table.Imperativo.Afirmativo[1] = stringutils_1.clearLastAccent(this.table.Imperativo.Afirmativo[1]);
            }
        }
    }
}
exports.estar = estar;
class forzar extends hablar {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
    }
    setIndicativoPresente() {
        const local = this.stem.replace(/o/, 'ue');
        this.setIndicativoPresentePattern125(local, local);
    }
    setIndicativoPreteritoIndefinido() {
        this.setIndicativoPreteritoIndefinidoPattern0(this.stem.replace(/z$/, 'c'));
    }
    setSubjuntivoPresente() {
        this.setSubjuntivoPresentePattern0125(this.stem.replace(/orz/, 'uerc'), this.stem.replace(/z/, 'c'));
    }
}
exports.forzar = forzar;
class jugar extends hablar {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
    }
    setIndicativoPresente() {
        const local = this.stem.replace(/g/, 'eg');
        this.setIndicativoPresentePattern125(local, local);
    }
    setIndicativoPreteritoIndefinido() {
        this.setIndicativoPreteritoIndefinidoPattern0(this.stem.replace(/g$/, 'gu'));
    }
    setSubjuntivoPresente() {
        this.setSubjuntivoPresentePattern0125(this.stem.replace(/g$/, 'egu'), this.stem.replace(/g$/, 'gu'));
    }
}
exports.jugar = jugar;
class pagar extends hablar {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.desinences.Indicativo.PreteritoIndefinido[0] = 'ué';
        this.desinences.Subjuntivo.Presente = this.desinences.Subjuntivo.Presente.map(d => `u${d}`);
    }
}
exports.pagar = pagar;
class regar extends hablar {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/(.*)e/, '$1ie');
        this.desinences.Indicativo.PreteritoIndefinido[0] = 'ué';
        this.desinences.Subjuntivo.Presente = this.desinences.Subjuntivo.Presente.map(d => `u${d}`);
    }
    setIndicativoPresente() {
        this.setIndicativoPresentePattern125(this.alteredStem, this.alteredStem);
    }
    setSubjuntivoPresente() {
        this.setSubjuntivoPresentePattern0125(this.alteredStem);
    }
}
exports.regar = regar;
class rozar extends hablar {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/z$/, 'c');
    }
    setIndicativoPreteritoIndefinido() {
        this.setIndicativoPreteritoIndefinidoPattern0(this.alteredStem);
    }
    setSubjuntivoPresente() {
        this.setTable('Subjuntivo', 'Presente', Array_6.map(() => this.alteredStem));
    }
}
exports.rozar = rozar;
class sacar extends hablar {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
    }
    setIndicativoPreteritoIndefinido() {
        this.setIndicativoPreteritoIndefinidoPattern0(this.stem.replace(/c$/, 'qu'));
    }
    setSubjuntivoPresente() {
        const alteredStem = this.stem.replace(/(.*)c/, '$1qu');
        this.setTable('Subjuntivo', 'Presente', Array_6.map(() => alteredStem));
    }
}
exports.sacar = sacar;
class tropezar extends hablar {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/e(.?)z$/, 'ie$1z');
    }
    setIndicativoPresente() {
        this.setIndicativoPresentePattern125(this.alteredStem, this.alteredStem);
    }
    setIndicativoPreteritoIndefinido() {
        this.setIndicativoPreteritoIndefinidoPattern0(this.stem.replace(/z$/, 'c'));
    }
    setSubjuntivoPresente() {
        this.setSubjuntivoPresentePattern0125(this.stem.replace(/e(.?)z$/, 'ie$1c'), this.stem.replace(/z$/, 'c'));
    }
}
exports.tropezar = tropezar;
class vaciar extends hablar {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/(.*)i/, '$1í');
        if (typeof this.attributes['M'] !== 'undefined' && this.attributes['M'] === 'true') {
            if (region === 'voseo') {
                this.desinences.Indicativo.Presente[1] = 'as';
            }
            if (region === 'castellano') {
                this.desinences.Indicativo.Presente[4] = 'ais';
                this.desinences.Subjuntivo.Presente[4] = 'eis';
            }
            if (region === 'formal') {
                this.desinences.Indicativo.PreteritoIndefinido[1] = 'o';
            }
            this.desinences.Indicativo.PreteritoIndefinido[0] = 'e';
            this.desinences.Indicativo.PreteritoIndefinido[2] = 'o';
        }
    }
    setIndicativoPresente() {
        this.setIndicativoPresentePattern125(this.alteredStem, this.alteredStem);
    }
    setSubjuntivoPresente() {
        this.setSubjuntivoPresentePattern0125(this.alteredStem);
    }
}
exports.vaciar = vaciar;
class volcar extends hablar {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
    }
    setIndicativoPresente() {
        this.setIndicativoPresentePattern125(this.stem.replace(/(.*)o/, '$1ue'), this.stem.replace(/(.*)o/, '$1ue'));
    }
    setIndicativoPreteritoIndefinido() {
        this.setIndicativoPreteritoIndefinidoPattern0(this.stem.replace(/c$/, 'qu'));
    }
    setSubjuntivoPresente() {
        this.setSubjuntivoPresentePattern0125(this.stem.replace(/(.*)o(.*)c/, '$1ue$2qu'), this.stem.replace(/c$/, 'qu'));
    }
}
exports.volcar = volcar;

},
"ermodels":function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.yacer = exports.volver = exports.ver = exports.vencer = exports.valer = exports.traer = exports.torcer = exports.tener = exports.tender = exports.tañer = exports.ser = exports.saber = exports.romper = exports.responder = exports.raer = exports.querer = exports.rever = exports.poner = exports.poder = exports.placer = exports.oler = exports.nacer = exports.mover = exports.haber = exports.rehacer = exports.hacer = exports.creer = exports.corroer = exports.coger = exports.caer = exports.caber = exports.temer = void 0;
const basemodel_1 = require("basemodel");
const Array_2 = Array(2).fill('');
const Array_3 = Array(3).fill('');
const Array_5 = Array(5).fill('');
const Array_6 = Array(6).fill('');
const commonHaberIndicativoFuturoImperfecto = (region) => {
    return ['ré',
        region !== 'formal' ? 'rás' : 'rá',
        'rá',
        'remos',
        region !== 'castellano' ? 'rán' : 'réis',
        'rán'
    ];
};
const commonHaberIndicativoCondicionalSimple = (region) => {
    return ['ría',
        region !== 'formal' ? 'rías' : 'ría',
        'ría',
        'ríamos',
        region !== 'castellano' ? 'rían' : 'ríais',
        'rían'
    ];
};
const commonCaerIndicativoPreteritoIndefinido = (region) => {
    return ['í',
        region !== 'formal' ? 'íste' : 'yó',
        'yó',
        'ímos',
        region !== 'castellano' ? 'yeron' : 'ísteis',
        'yeron'
    ];
};
const commonCaerSubjuntivoPreteritoImperfectoRa = (region) => {
    return ['yera',
        region !== 'formal' ? 'yeras' : 'yera',
        'yera',
        'yéramos',
        region !== 'castellano' ? 'yeran' : 'yerais',
        'yeran'
    ];
};
const commonCaerSubjuntivoPreteritoImperfectoSe = (region) => commonCaerSubjuntivoPreteritoImperfectoRa(region).map(d => d.replace(/ra/, 'se'));
const commonCaerSubjuntivoFuturoImperfecto = (region) => commonCaerSubjuntivoPreteritoImperfectoRa(region).map(d => d.replace(/ra/, 're'));
class temer extends basemodel_1.BaseModel {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.desinences = this.initDesinences(region);
    }
    setParticipio() {
        super.setParticipio();
        const PR = this.attributes['PR'];
        if (PR) {
            const [expression, alteredStem] = PR.split('/');
            this.participioCompuesto = this.participioCompuesto.replace(expression, alteredStem);
            this.table.Impersonal.Participio = this.participioCompuesto;
        }
    }
    initDesinences(region) {
        return {
            Impersonal: {
                Infinitivo: !this.reflexive ? 'er' : 'erse',
                Gerundio: !this.reflexive ? 'iendo' : 'iéndose',
                Participio: 'ido'
            },
            Indicativo: {
                Presente: ['o',
                    region !== 'voseo' ? (region !== 'formal' ? 'es' : 'e') : 'és',
                    'e',
                    'emos',
                    region !== 'castellano' ? 'en' : 'éis',
                    'en'],
                PreteritoImperfecto: ['ía',
                    region !== 'formal' ? 'ías' : 'ía',
                    'ía',
                    'íamos',
                    region !== 'castellano' ? 'ían' : 'íais',
                    'ían'],
                PreteritoIndefinido: ['í',
                    region !== 'formal' ? 'iste' : 'ió',
                    'ió',
                    'imos',
                    region !== 'castellano' ? 'ieron' : 'isteis',
                    'ieron'],
                FuturoImperfecto: ['eré',
                    region !== 'formal' ? 'erás' : 'erá',
                    'erá',
                    'eremos',
                    region !== 'castellano' ? 'erán' : 'eréis',
                    'erán'],
                CondicionalSimple: ['ería',
                    region !== 'formal' ? 'erías' : 'ería',
                    'ería',
                    'eríamos',
                    region !== 'castellano' ? 'erían' : 'eríais',
                    'erían']
            },
            Subjuntivo: {
                Presente: ['a',
                    region !== 'formal' ? 'as' : 'a',
                    'a',
                    'amos',
                    region !== 'castellano' ? 'an' : 'áis',
                    'an'],
                PreteritoImperfectoRa: ['iera',
                    region !== 'formal' ? 'ieras' : 'iera',
                    'iera',
                    'iéramos',
                    region !== 'castellano' ? 'ieran' : 'ierais',
                    'ieran'],
                PreteritoImperfectoSe: ['iese',
                    region !== 'formal' ? 'ieses' : 'iese',
                    'iese',
                    'iésemos',
                    region !== 'castellano' ? 'iesen' : 'ieseis',
                    'iesen'],
                FuturoImperfecto: ['iere',
                    region !== 'formal' ? 'ieres' : 'iere',
                    'iere',
                    'iéremos',
                    region !== 'castellano' ? 'ieren' : 'iereis',
                    'ieren']
            }
        };
    }
}
exports.temer = temer;
class caber extends temer {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/ab/, 'up');
        this.alteredStemArray = Array_6.map(() => this.alteredStem);
        this.secondAlteredStem = this.stem.replace(/.*/, 'quep');
        this.secondAlteredStemArray = Array_6.map(() => this.secondAlteredStem);
        this.desinences.Indicativo.PreteritoIndefinido[0] = 'e';
        this.desinences.Indicativo.PreteritoIndefinido[2] = 'o';
        if (region === 'formal') {
            this.desinences.Indicativo.PreteritoIndefinido[1] = 'o';
        }
        this.desinences.Indicativo.FuturoImperfecto = commonHaberIndicativoFuturoImperfecto(region);
        this.desinences.Indicativo.CondicionalSimple = commonHaberIndicativoCondicionalSimple(region);
    }
    setIndicativoPresente() {
        this.setTable('Indicativo', 'Presente', [
            this.secondAlteredStem,
            ...Array_5.map(() => this.stem)
        ]);
    }
    setIndicativoPreteritoIndefinido() {
        this.setTable('Indicativo', 'PreteritoIndefinido', this.alteredStemArray);
    }
    setSubjuntivoPresente() {
        this.setTable('Subjuntivo', 'Presente', this.secondAlteredStemArray);
    }
    setSubjuntivoPreteritoImperfectoRa() {
        this.setTable('Subjuntivo', 'PreteritoImperfectoRa', this.alteredStemArray);
    }
    setSubjuntivoPreteritoImperfectoSe() {
        this.setTable('Subjuntivo', 'PreteritoImperfectoSe', this.alteredStemArray);
    }
    setSubjuntivoFuturoImperfecto() {
        this.setTable('Subjuntivo', 'FuturoImperfecto', this.alteredStemArray);
    }
}
exports.caber = caber;
class caer extends temer {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.desinences.Impersonal.Gerundio = !this.reflexive ? 'yendo' : 'yéndose';
        this.desinences.Impersonal.Participio = 'ído';
        this.desinences.Indicativo.Presente[0] = `ig${this.desinences.Indicativo.Presente[0]}`;
        this.desinences.Subjuntivo.Presente = this.desinences.Subjuntivo.Presente.map(d => `ig${d}`);
        this.desinences.Indicativo.PreteritoIndefinido = commonCaerIndicativoPreteritoIndefinido(region);
        this.desinences.Subjuntivo.PreteritoImperfectoRa = commonCaerSubjuntivoPreteritoImperfectoRa(region);
        this.desinences.Subjuntivo.PreteritoImperfectoSe = commonCaerSubjuntivoPreteritoImperfectoSe(region);
        this.desinences.Subjuntivo.FuturoImperfecto = commonCaerSubjuntivoFuturoImperfecto(region);
    }
}
exports.caer = caer;
class coger extends temer {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/g$/, 'j');
        this.alteredStemArray = Array_6.map(() => this.alteredStem);
    }
    setIndicativoPresente() {
        this.setTable('Indicativo', 'Presente', [
            this.alteredStem,
            ...Array_5.map(() => this.stem)
        ]);
    }
    setSubjuntivoPresente() {
        this.setTable('Subjuntivo', 'Presente', this.alteredStemArray);
    }
}
exports.coger = coger;
class corroer extends temer {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.desinences.Impersonal.Gerundio = this.desinences.Impersonal.Gerundio.replace(/i/, 'y');
        this.desinences.Impersonal.Participio = this.desinences.Impersonal.Participio.replace(/i/, 'í');
        if (this.version === '1') {
            this.desinences.Indicativo.Presente[0] = `ig${this.desinences.Indicativo.Presente[0]}`;
            this.desinences.Subjuntivo.Presente = this.desinences.Subjuntivo.Presente.map(d => `ig${d}`);
        }
        else if (this.version === '2') {
            this.desinences.Indicativo.Presente[0] = `y${this.desinences.Indicativo.Presente[0]}`;
            this.desinences.Subjuntivo.Presente = this.desinences.Subjuntivo.Presente.map(d => `y${d}`);
        }
        this.desinences.Indicativo.PreteritoIndefinido = commonCaerIndicativoPreteritoIndefinido(region);
        this.desinences.Subjuntivo.PreteritoImperfectoRa = commonCaerSubjuntivoPreteritoImperfectoRa(region);
        this.desinences.Subjuntivo.PreteritoImperfectoSe = commonCaerSubjuntivoPreteritoImperfectoSe(region);
        this.desinences.Subjuntivo.FuturoImperfecto = commonCaerSubjuntivoFuturoImperfecto(region);
    }
}
exports.corroer = corroer;
class creer extends temer {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.desinences.Impersonal.Gerundio = this.desinences.Impersonal.Gerundio.replace(/i/, 'y');
        this.desinences.Impersonal.Participio = this.desinences.Impersonal.Participio.replace(/i/, 'í');
        this.desinences.Indicativo.PreteritoIndefinido = commonCaerIndicativoPreteritoIndefinido(region);
        this.desinences.Subjuntivo.PreteritoImperfectoRa = commonCaerSubjuntivoPreteritoImperfectoRa(region);
        this.desinences.Subjuntivo.PreteritoImperfectoSe = commonCaerSubjuntivoPreteritoImperfectoSe(region);
        this.desinences.Subjuntivo.FuturoImperfecto = commonCaerSubjuntivoFuturoImperfecto(region);
    }
}
exports.creer = creer;
class hacer extends temer {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.desinences.Indicativo.PreteritoIndefinido[0] = 'e';
        if (region === 'formal') {
            this.desinences.Indicativo.PreteritoIndefinido[1] = 'o';
        }
        this.desinences.Indicativo.PreteritoIndefinido[2] = 'o';
        this.desinences.Indicativo.FuturoImperfecto = commonHaberIndicativoFuturoImperfecto(region);
        this.desinences.Indicativo.CondicionalSimple = commonHaberIndicativoCondicionalSimple(region);
    }
    setParticipio() {
        this.participioCompuesto = `${this.stem}${this.desinences.Impersonal.Participio}`.replace(/acid/, 'ech');
        this.table.Impersonal.Participio = this.participioCompuesto;
    }
    setIndicativoPresente() {
        this.setTable('Indicativo', 'Presente', [
            this.stem.replace(/c$/, 'g'),
            ...Array_5.map(() => this.stem)
        ]);
    }
    setIndicativoPreteritoIndefinido() {
        const local = this.stem.replace(/(.*)a/, '$1i');
        const acToIz = this.stem.replace(/ac$/, 'iz');
        switch (this.region) {
            default:
                this.setTable('Indicativo', 'PreteritoIndefinido', [
                    local,
                    local,
                    acToIz,
                    local,
                    local,
                    local
                ]);
                break;
            case 'formal':
                this.setTable('Indicativo', 'PreteritoIndefinido', [
                    local,
                    acToIz,
                    acToIz,
                    local,
                    local,
                    local
                ]);
        }
    }
    setIndicativoFuturoImperfecto() {
        const local = this.stem.replace(/c$/, '');
        this.setTable('Indicativo', 'FuturoImperfecto', Array_6.map(() => local));
    }
    setIndicativoCondicionalSimple() {
        const local = this.stem.replace(/c$/, '');
        this.setTable('Indicativo', 'CondicionalSimple', Array_6.map(() => local));
    }
    setSubjuntivoPresente() {
        const local = this.stem.replace(/c$/, 'g');
        this.setTable('Subjuntivo', 'Presente', Array_6.map(() => local));
    }
    setSubjuntivoPreteritoImperfectoRa() {
        const local = this.stem.replace(/(.*)a/, '$1i');
        this.setTable('Subjuntivo', 'PreteritoImperfectoRa', Array_6.map(() => local));
    }
    setSubjuntivoPreteritoImperfectoSe() {
        const local = this.stem.replace(/(.*)a/, '$1i');
        this.setTable('Subjuntivo', 'PreteritoImperfectoSe', Array_6.map(() => local));
    }
    setSubjuntivoFuturoImperfecto() {
        const local = this.stem.replace(/(.*)a/, '$1i');
        this.setTable('Subjuntivo', 'FuturoImperfecto', Array_6.map(() => local));
    }
    setImperativoAfirmativo() {
        super.setImperativoAfirmativo();
        switch (this.region) {
            case 'castellano':
            case 'canarias':
                if (this.version === '0') {
                    this.table.Imperativo.Afirmativo[1] =
                        this.table.Imperativo.Afirmativo[1].replace(/[aá]ce/, 'az');
                }
        }
    }
}
exports.hacer = hacer;
class rehacer extends hacer {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
    }
    setIndicativoPreteritoIndefinido() {
        const local = this.stem.replace(/(.*)a/, '$1i');
        const acToIz = this.stem.replace(/ac$/, 'íz');
        switch (this.region) {
            default:
                this.setTable('Indicativo', 'PreteritoIndefinido', [
                    this.stem.replace(/(.*)a/, '$1í'),
                    local,
                    acToIz,
                    local,
                    local,
                    local
                ]);
                break;
            case 'formal':
                this.setTable('Indicativo', 'PreteritoIndefinido', [
                    this.stem.replace(/(.*)a/, '$1í'),
                    acToIz,
                    acToIz,
                    local,
                    local,
                    local
                ]);
        }
    }
}
exports.rehacer = rehacer;
class haber extends temer {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.desinences.Indicativo.Presente = ['e',
            region !== 'formal' ? 'as' : 'a',
            'a',
            'emos',
            region !== 'castellano' ? 'an' : 'éis',
            'an'
        ];
        this.desinences.Indicativo.PreteritoIndefinido[0] = 'e';
        if (region === 'formal') {
            this.desinences.Indicativo.PreteritoIndefinido[1] = 'o';
        }
        this.desinences.Indicativo.PreteritoIndefinido[2] = 'o';
        this.desinences.Indicativo.FuturoImperfecto = commonHaberIndicativoFuturoImperfecto(region);
        this.desinences.Indicativo.CondicionalSimple = commonHaberIndicativoCondicionalSimple(region);
    }
    setIndicativoPresente() {
        const local = this.stem.replace(/ab/, '');
        switch (this.region) {
            case 'castellano':
                this.setTable('Indicativo', 'Presente', [
                    local,
                    local,
                    local,
                    local,
                    this.stem,
                    local
                ]);
                break;
            case 'voseo':
            case 'canarias':
            case 'formal':
                this.setTable('Indicativo', 'Presente', Array_6.map(() => local));
                break;
        }
    }
    setIndicativoPreteritoIndefinido() {
        const local = this.stem.replace(/a/, 'u');
        this.setTable('Indicativo', 'PreteritoIndefinido', Array_6.map(() => local));
    }
    setSubjuntivoPresente() {
        const local = this.stem.replace(/b/, 'y');
        this.setTable('Subjuntivo', 'Presente', Array_6.map(() => local));
    }
    setSubjuntivoPreteritoImperfectoRa() {
        const local = this.stem.replace(/a/, 'u');
        this.setTable('Subjuntivo', 'PreteritoImperfectoRa', Array_6.map(() => local));
    }
    setSubjuntivoPreteritoImperfectoSe() {
        const local = this.stem.replace(/a/, 'u');
        this.setTable('Subjuntivo', 'PreteritoImperfectoSe', Array_6.map(() => local));
    }
    setSubjuntivoFuturoImperfecto() {
        const local = this.stem.replace(/a/, 'u');
        this.setTable('Subjuntivo', 'FuturoImperfecto', Array_6.map(() => local));
    }
    setImperativoAfirmativo() {
        super.setImperativoAfirmativo();
        if (this.region !== 'formal') {
            this.table.Imperativo.Afirmativo[1] = this.table.Imperativo.Afirmativo[1].replace(/a/, 'e');
        }
    }
}
exports.haber = haber;
class mover extends temer {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/(.*)o/, '$1ue');
    }
    setIndicativoPresente() {
        this.setIndicativoPresentePattern125(this.alteredStem, this.alteredStem);
    }
    setSubjuntivoPresente() {
        this.setSubjuntivoPresentePattern0125(this.alteredStem);
    }
}
exports.mover = mover;
class nacer extends temer {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/s?c$/, 'zc');
    }
    setIndicativoPresente() {
        this.setTable('Indicativo', 'Presente', [
            this.alteredStem,
            ...Array_5.map(() => this.stem)
        ]);
    }
    setSubjuntivoPresente() {
        this.setTable('Subjuntivo', 'Presente', Array_6.map(() => this.alteredStem));
    }
}
exports.nacer = nacer;
class oler extends temer {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/^o/, 'hue');
    }
    setIndicativoPresente() {
        this.setIndicativoPresentePattern125(this.alteredStem, this.alteredStem);
    }
    setSubjuntivoPresente() {
        this.setSubjuntivoPresentePattern0125(this.alteredStem);
    }
}
exports.oler = oler;
class placer extends temer {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/c$/, 'zc');
        if (this.version === '1') {
            this.desinences.Indicativo.PreteritoIndefinido[2] = 'o';
            if (region === 'formal') {
                this.desinences.Indicativo.PreteritoIndefinido[1] = 'o';
            }
        }
    }
    setIndicativoPresente() {
        this.setTable('Indicativo', 'Presente', [
            this.alteredStem,
            ...Array_5.map(() => this.stem)
        ]);
    }
    setIndicativoPreteritoIndefinido() {
        if (this.version === '0') {
            this.setTable('Indicativo', 'PreteritoIndefinido');
        }
        else {
            const local = this.stem.replace(/ac/, 'ug');
            if (this.region === 'formal') {
                this.setTable('Indicativo', 'PreteritoIndefinido', [
                    this.stem,
                    local,
                    local,
                    this.stem,
                    this.stem,
                    this.stem
                ]);
            }
            else {
                this.setTable('Indicativo', 'PreteritoIndefinido', [
                    this.stem,
                    this.stem,
                    local,
                    this.stem,
                    this.stem,
                    this.stem
                ]);
            }
        }
    }
    setSubjuntivoPresente() {
        if (this.version === '0') {
            this.setTable('Subjuntivo', 'Presente', Array_6.map(() => this.alteredStem));
        }
        else {
            const local = this.stem.replace(/ac/, 'eg');
            if (this.region === 'formal') {
                this.setTable('Subjuntivo', 'Presente', [
                    this.alteredStem,
                    local,
                    local,
                    this.alteredStem,
                    this.alteredStem,
                    this.alteredStem
                ]);
            }
            else {
                this.setTable('Subjuntivo', 'Presente', [
                    this.alteredStem,
                    this.alteredStem,
                    local,
                    this.alteredStem,
                    this.alteredStem,
                    this.alteredStem
                ]);
            }
        }
    }
    setSubjuntivoPreteritoImperfectoRa() {
        if (this.version === '0') {
            this.setTable('Subjuntivo', 'PreteritoImperfectoRa');
        }
        else {
            const local = this.stem.replace(/ac/, 'ugu');
            if (this.region === 'formal') {
                this.setTable('Subjuntivo', 'PreteritoImperfectoRa', [
                    this.stem,
                    local,
                    local,
                    this.stem,
                    this.stem,
                    this.stem
                ]);
            }
            else {
                this.setTable('Subjuntivo', 'PreteritoImperfectoRa', [
                    this.stem,
                    this.stem,
                    local,
                    this.stem,
                    this.stem,
                    this.stem
                ]);
            }
        }
    }
    setSubjuntivoPreteritoImperfectoSe() {
        if (this.version === '0') {
            this.setTable('Subjuntivo', 'PreteritoImperfectoSe');
        }
        else {
            if (this.region === 'formal') {
                this.setTable('Subjuntivo', 'PreteritoImperfectoSe', [
                    this.stem,
                    ...Array_2.map(() => this.stem.replace(/ac/, 'ugu')),
                    ...Array_3.map(() => this.stem)
                ]);
            }
            else {
                this.setTable('Subjuntivo', 'PreteritoImperfectoSe', [
                    ...Array_2.map(() => this.stem),
                    this.stem.replace(/ac/, 'ugu'),
                    ...Array_3.map(() => this.stem)
                ]);
            }
        }
    }
    setSubjuntivoFuturoImperfecto() {
        if (this.version === '0') {
            this.setTable('Subjuntivo', 'FuturoImperfecto');
        }
        else {
            if (this.region === 'formal') {
                this.setTable('Subjuntivo', 'FuturoImperfecto', [
                    this.stem,
                    ...Array_2.map(() => this.stem.replace(/ac/, 'ugu')),
                    ...Array_3.map(() => this.stem)
                ]);
            }
            else {
                this.setTable('Subjuntivo', 'FuturoImperfecto', [
                    ...Array_2.map(() => this.stem),
                    this.stem.replace(/ac/, 'ugu'),
                    ...Array_3.map(() => this.stem)
                ]);
            }
        }
    }
}
exports.placer = placer;
class poder extends temer {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/o/, 'u');
        this.alteredStemArray = Array_6.map(() => this.alteredStem);
        this.desinences.Indicativo.PreteritoIndefinido[0] = 'e';
        if (region === 'formal') {
            this.desinences.Indicativo.PreteritoIndefinido[1] = 'o';
        }
        this.desinences.Indicativo.PreteritoIndefinido[2] = 'o';
        this.desinences.Indicativo.FuturoImperfecto = commonHaberIndicativoFuturoImperfecto(region);
        this.desinences.Indicativo.CondicionalSimple = commonHaberIndicativoCondicionalSimple(region);
    }
    setGerundio() {
        super.setGerundio(this.alteredStem);
    }
    setIndicativoPresente() {
        this.setIndicativoPresentePattern125(this.stem.replace(/o/, 'ue'), this.stem.replace(/o/, 'ue'));
    }
    setIndicativoPreteritoIndefinido() {
        this.setTable('Indicativo', 'PreteritoIndefinido', this.alteredStemArray);
    }
    setSubjuntivoPresente() {
        this.setSubjuntivoPresentePattern0125(this.stem.replace(/o/, 'ue'));
    }
    setSubjuntivoPreteritoImperfectoRa() {
        this.setTable('Subjuntivo', 'PreteritoImperfectoRa', this.alteredStemArray);
    }
    setSubjuntivoPreteritoImperfectoSe() {
        this.setTable('Subjuntivo', 'PreteritoImperfectoSe', this.alteredStemArray);
    }
    setSubjuntivoFuturoImperfecto() {
        this.setTable('Subjuntivo', 'FuturoImperfecto', this.alteredStemArray);
    }
}
exports.poder = poder;
class poner extends temer {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/on$/, 'us');
        this.alteredStemArray = Array_6.map(() => this.alteredStem);
        const second = this.stem.replace(/$/, 'd');
        this.secondAlteredStemArray = Array_6.map(() => second);
        this.desinences.Indicativo.Presente[0] = 'go';
        this.desinences.Indicativo.PreteritoIndefinido[0] = 'e';
        if (region === 'formal') {
            this.desinences.Indicativo.PreteritoIndefinido[1] = 'o';
        }
        this.desinences.Indicativo.PreteritoIndefinido[2] = 'o';
        this.desinences.Indicativo.FuturoImperfecto = commonHaberIndicativoFuturoImperfecto(region);
        this.desinences.Indicativo.CondicionalSimple = commonHaberIndicativoCondicionalSimple(region);
    }
    setParticipio() {
        this.participioCompuesto = `${this.stem}${this.desinences.Impersonal.Participio}`.replace(/onid/, 'uest');
        this.table.Impersonal.Participio = this.participioCompuesto;
    }
    setIndicativoPreteritoIndefinido() {
        this.setTable('Indicativo', 'PreteritoIndefinido', this.alteredStemArray);
    }
    setIndicativoFuturoImperfecto() {
        this.setTable('Indicativo', 'FuturoImperfecto', this.secondAlteredStemArray);
    }
    setIndicativoCondicionalSimple() {
        this.setTable('Indicativo', 'CondicionalSimple', this.secondAlteredStemArray);
    }
    setSubjuntivoPresente() {
        const replace = this.stem.replace(/on$/, 'ong');
        this.setTable('Subjuntivo', 'Presente', Array_6.map(() => replace));
    }
    setSubjuntivoPreteritoImperfectoRa() {
        this.setTable('Subjuntivo', 'PreteritoImperfectoRa', this.alteredStemArray);
    }
    setSubjuntivoPreteritoImperfectoSe() {
        this.setTable('Subjuntivo', 'PreteritoImperfectoSe', this.alteredStemArray);
    }
    setSubjuntivoFuturoImperfecto() {
        this.setTable('Subjuntivo', 'FuturoImperfecto', this.alteredStemArray);
    }
    setImperativoAfirmativo() {
        super.setImperativoAfirmativo();
        this.setImperativoAfirmativoMono(/(.*)p[oó]ne/, 'pon', 'pón');
    }
}
exports.poner = poner;
class rever extends temer {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.desinences.Impersonal.Participio = 'isto';
        this.desinences.Indicativo.Presente[0] = 'eo';
        this.desinences.Indicativo.Presente[1] = region === 'formal' ? 'é' : 'és';
        this.desinences.Indicativo.Presente[2] = 'é';
        if (region !== 'castellano') {
            this.desinences.Indicativo.Presente[4] = 'én';
        }
        this.desinences.Indicativo.Presente[5] = 'én';
        this.desinences.Indicativo.PreteritoImperfecto =
            this.desinences.Indicativo.PreteritoImperfecto.map(d => `e${d}`);
        this.desinences.Subjuntivo.Presente =
            this.desinences.Subjuntivo.Presente.map(d => `e${d}`);
    }
    setImperativoAfirmativo() {
        super.setImperativoAfirmativo();
        this.setImperativoAfirmativoMono(/(.*)v[eé]/, 've', 'vé');
    }
}
exports.rever = rever;
class querer extends temer {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/ue/, 'uie');
        const secondAltered = this.stem.replace(/er$/, 'is');
        this.secondAlteredArray = Array_6.map(() => secondAltered);
        this.desinences.Indicativo.PreteritoIndefinido = ['ise',
            region !== 'formal' ? 'isiste' : 'iso',
            'iso',
            'isimos',
            region !== 'castellano' ? 'isieron' : 'isisteis',
            'isieron'];
        this.desinences.Indicativo.FuturoImperfecto = commonHaberIndicativoFuturoImperfecto(region);
        this.desinences.Indicativo.CondicionalSimple = commonHaberIndicativoCondicionalSimple(region);
    }
    setIndicativoPresente() {
        this.setIndicativoPresentePattern125(this.alteredStem, this.alteredStem);
    }
    setIndicativoPreteritoIndefinido() {
        const local = this.stem.replace(/uer/, 'u');
        this.setTable('Indicativo', 'PreteritoIndefinido', Array_6.map(() => local));
    }
    setSubjuntivoPresente() {
        this.setSubjuntivoPresentePattern0125(this.alteredStem);
    }
    setSubjuntivoPreteritoImperfectoRa() {
        this.setTable('Subjuntivo', 'PreteritoImperfectoRa', this.secondAlteredArray);
    }
    setSubjuntivoPreteritoImperfectoSe() {
        this.setTable('Subjuntivo', 'PreteritoImperfectoSe', this.secondAlteredArray);
    }
    setSubjuntivoFuturoImperfecto() {
        this.setTable('Subjuntivo', 'FuturoImperfecto', this.secondAlteredArray);
    }
}
exports.querer = querer;
class raer extends temer {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.desinences.Impersonal.Gerundio = this.desinences.Impersonal.Gerundio.replace(/i/, 'y');
        this.desinences.Impersonal.Participio = this.desinences.Impersonal.Participio.replace(/i/, 'í');
        if (this.version === '0') {
            this.desinences.Indicativo.Presente[0] = 'igo';
            this.desinences.Subjuntivo.Presente =
                this.desinences.Subjuntivo.Presente.map(d => `ig${d}`);
        }
        else {
            this.desinences.Indicativo.Presente[0] = 'yo';
            this.desinences.Subjuntivo.Presente =
                this.desinences.Subjuntivo.Presente.map(d => `y${d}`);
        }
        this.desinences.Indicativo.PreteritoIndefinido = commonCaerIndicativoPreteritoIndefinido(region);
        this.desinences.Subjuntivo.PreteritoImperfectoRa = commonCaerSubjuntivoPreteritoImperfectoRa(region);
        this.desinences.Subjuntivo.PreteritoImperfectoSe = commonCaerSubjuntivoPreteritoImperfectoSe(region);
        this.desinences.Subjuntivo.FuturoImperfecto = commonCaerSubjuntivoFuturoImperfecto(region);
    }
}
exports.raer = raer;
class responder extends temer {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/sp.*/, 'p');
        this.desinences.Indicativo.PreteritoIndefinido = ['use',
            region !== 'formal' ? 'usiste' : 'uso',
            'uso',
            'usimos',
            region !== 'castellano' ? 'usieron' : 'usisteis',
            'usieron'];
    }
    setIndicativoPreteritoIndefinido() {
        this.setTable('Indicativo', 'PreteritoIndefinido', Array_6.map(() => this.alteredStem));
    }
}
exports.responder = responder;
class romper extends temer {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.desinences.Impersonal.Participio = 'o';
    }
    setParticipio() {
        this.participioCompuesto = `${this.stem}${this.desinences.Impersonal.Participio}`.replace(/mp/, 't');
        this.table.Impersonal.Participio = this.participioCompuesto;
    }
}
exports.romper = romper;
class saber extends temer {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/ab/, 'up');
        this.alteredStemArray = Array_6.map(() => this.alteredStem);
        this.desinences.Indicativo.Presente[0] = '';
        if (region === 'formal') {
            this.desinences.Indicativo.PreteritoIndefinido[1] = 'o';
        }
        this.desinences.Indicativo.PreteritoIndefinido[0] = 'e';
        this.desinences.Indicativo.PreteritoIndefinido[2] = 'o';
        this.desinences.Indicativo.FuturoImperfecto =
            this.desinences.Indicativo.FuturoImperfecto.map(d => d.replace(/^e/, ''));
        this.desinences.Indicativo.CondicionalSimple =
            this.desinences.Indicativo.CondicionalSimple.map(d => d.replace(/^e/, ''));
    }
    setIndicativoPresente() {
        this.setTable('Indicativo', 'Presente', [
            this.stem.replace(/ab/, 'é'),
            ...Array_5.map(() => this.stem)
        ]);
    }
    setIndicativoPreteritoIndefinido() {
        this.setTable('Indicativo', 'PreteritoIndefinido', this.alteredStemArray);
    }
    setSubjuntivoPresente() {
        const local = this.stem.replace(/ab/, 'ep');
        this.setTable('Subjuntivo', 'Presente', Array_6.map(() => local));
    }
    setSubjuntivoPreteritoImperfectoRa() {
        this.setTable('Subjuntivo', 'PreteritoImperfectoRa', this.alteredStemArray);
    }
    setSubjuntivoPreteritoImperfectoSe() {
        this.setTable('Subjuntivo', 'PreteritoImperfectoSe', this.alteredStemArray);
    }
    setSubjuntivoFuturoImperfecto() {
        this.setTable('Subjuntivo', 'FuturoImperfecto', this.alteredStemArray);
    }
}
exports.saber = saber;
class ser extends temer {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredeStem = this.stem.replace(/s/, 'fu');
        this.alteredStemArray = Array_6.map(() => this.alteredeStem);
        this.desinences.Indicativo.Presente = ['soy',
            region !== 'voseo' ? (region !== 'formal' ? 'eres' : 'es') : 'sos',
            'es',
            'somos',
            region !== 'castellano' ? 'son' : 'sois',
            'son'];
        this.desinences.Indicativo.PreteritoImperfecto = ['era',
            region !== 'formal' ? 'eras' : 'era',
            'era',
            'éramos',
            region !== 'castellano' ? 'eran' : 'erais',
            'eran'];
        this.desinences.Indicativo.PreteritoIndefinido[0] = 'i';
        if (region === 'formal') {
            this.desinences.Indicativo.PreteritoIndefinido[1] = 'e';
        }
        this.desinences.Indicativo.PreteritoIndefinido[2] = 'e';
        if (region !== 'castellano') {
            this.desinences.Indicativo.PreteritoIndefinido[4] = 'eron';
        }
        this.desinences.Indicativo.PreteritoIndefinido[5] = 'eron';
        this.desinences.Subjuntivo.Presente =
            this.desinences.Subjuntivo.Presente.map(d => `e${d}`);
        this.desinences.Subjuntivo.PreteritoImperfectoRa =
            this.desinences.Subjuntivo.PreteritoImperfectoRa.map(d => d.replace(/^i/, ''));
        this.desinences.Subjuntivo.PreteritoImperfectoSe =
            this.desinences.Subjuntivo.PreteritoImperfectoSe.map(d => d.replace(/^i/, ''));
        this.desinences.Subjuntivo.FuturoImperfecto =
            this.desinences.Subjuntivo.FuturoImperfecto.map(d => d.replace(/^i/, ''));
    }
    setIndicativoPresente() {
        this.setTable('Indicativo', 'Presente', Array_6.map(() => ''));
    }
    setIndicativoPreteritoImperfecto() {
        this.setTable('Indicativo', 'PreteritoImperfecto', Array_6.map(() => ''));
    }
    setIndicativoPreteritoIndefinido() {
        this.setTable('Indicativo', 'PreteritoIndefinido', this.alteredStemArray);
    }
    setSubjuntivoPreteritoImperfectoRa() {
        this.setTable('Subjuntivo', 'PreteritoImperfectoRa', this.alteredStemArray);
    }
    setSubjuntivoPreteritoImperfectoSe() {
        this.setTable('Subjuntivo', 'PreteritoImperfectoSe', this.alteredStemArray);
    }
    setSubjuntivoFuturoImperfecto() {
        this.setTable('Subjuntivo', 'FuturoImperfecto', this.alteredStemArray);
    }
    setImperativoAfirmativo() {
        super.setImperativoAfirmativo();
        if (this.region !== 'formal') {
            this.table.Imperativo.Afirmativo[1] =
                this.table.Imperativo.Afirmativo[1].replace(/.*/, 'sé');
        }
    }
}
exports.ser = ser;
class tañer extends temer {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.desinences.Impersonal.Gerundio = this.desinences.Impersonal.Gerundio.replace(/^i/, '');
        if (region === 'formal') {
            this.desinences.Indicativo.PreteritoIndefinido[1] = 'ó';
        }
        this.desinences.Indicativo.PreteritoIndefinido[2] = 'ó';
        if (region !== 'castellano') {
            this.desinences.Indicativo.PreteritoIndefinido[4] = 'eron';
        }
        this.desinences.Indicativo.PreteritoIndefinido[5] = 'eron';
        this.desinences.Subjuntivo.PreteritoImperfectoRa =
            this.desinences.Subjuntivo.PreteritoImperfectoRa.map(d => d.replace(/^i/, ''));
        this.desinences.Subjuntivo.PreteritoImperfectoSe =
            this.desinences.Subjuntivo.PreteritoImperfectoSe.map(d => d.replace(/^i/, ''));
        this.desinences.Subjuntivo.FuturoImperfecto =
            this.desinences.Subjuntivo.FuturoImperfecto.map(d => d.replace(/^i/, ''));
    }
}
exports.tañer = tañer;
class tender extends temer {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/(.*)e/, '$1ie');
    }
    setIndicativoPresente() {
        this.setIndicativoPresentePattern125(this.alteredStem, this.alteredStem);
    }
    setSubjuntivoPresente() {
        this.setSubjuntivoPresentePattern0125(this.alteredStem);
    }
}
exports.tender = tender;
class tener extends temer {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        const alteredStem = this.stem.replace(/(.*)en/, '$1uv');
        this.alteredStemArray = Array_6.map(() => alteredStem);
        this.desinences.Indicativo.Presente[0] = 'go';
        this.desinences.Indicativo.PreteritoIndefinido[0] = 'e';
        if (region === 'formal') {
            this.desinences.Indicativo.PreteritoIndefinido[1] = 'o';
        }
        this.desinences.Indicativo.PreteritoIndefinido[2] = 'o';
        this.desinences.Indicativo.FuturoImperfecto =
            this.desinences.Indicativo.FuturoImperfecto.map(d => d.replace(/^e/, 'd'));
        this.desinences.Indicativo.CondicionalSimple =
            this.desinences.Indicativo.CondicionalSimple.map(d => d.replace(/^e/, 'd'));
        this.desinences.Subjuntivo.Presente =
            this.desinences.Subjuntivo.Presente.map(d => `g${d}`);
    }
    setIndicativoPresente() {
        this.setIndicativoPresentePattern125(this.stem, this.stem.replace(/(.*)e/, '$1ie'));
    }
    setIndicativoPreteritoIndefinido() {
        this.setTable('Indicativo', 'PreteritoIndefinido', this.alteredStemArray);
    }
    setSubjuntivoPreteritoImperfectoRa() {
        this.setTable('Subjuntivo', 'PreteritoImperfectoRa', this.alteredStemArray);
    }
    setSubjuntivoPreteritoImperfectoSe() {
        this.setTable('Subjuntivo', 'PreteritoImperfectoSe', this.alteredStemArray);
    }
    setSubjuntivoFuturoImperfecto() {
        this.setTable('Subjuntivo', 'FuturoImperfecto', this.alteredStemArray);
    }
    setImperativoAfirmativo() {
        super.setImperativoAfirmativo();
        this.setImperativoAfirmativoMono(/(.*)ti[eé]ne/, 'ten', 'tén');
    }
}
exports.tener = tener;
class torcer extends temer {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/o(r?)c/, 'ue$1z');
    }
    setIndicativoPresente() {
        this.setIndicativoPresentePattern125(this.alteredStem, this.stem.replace(/(.*)o/, '$1ue'));
    }
    setSubjuntivoPresente() {
        this.setSubjuntivoPresentePattern0125(this.alteredStem, this.stem.replace(/(.*)c/, '$1z'));
    }
}
exports.torcer = torcer;
class traer extends temer {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.desinences.Impersonal.Gerundio = this.desinences.Impersonal.Gerundio.replace(/^i/, 'y');
        this.desinences.Impersonal.Participio = 'ído';
        this.desinences.Indicativo.Presente[0] = 'igo';
        this.desinences.Indicativo.PreteritoIndefinido[0] = 'e';
        if (region !== 'castellano') {
            this.desinences.Indicativo.PreteritoIndefinido[4] = 'eron';
            if (region === 'formal') {
                this.desinences.Indicativo.PreteritoIndefinido[1] = 'o';
            }
        }
        this.desinences.Indicativo.PreteritoIndefinido[2] = 'o';
        this.desinences.Indicativo.PreteritoIndefinido[5] = 'eron';
        this.desinences.Indicativo.PreteritoIndefinido =
            this.desinences.Indicativo.PreteritoIndefinido.map(d => `j${d}`);
        this.desinences.Subjuntivo.Presente =
            this.desinences.Subjuntivo.Presente.map(d => `ig${d}`);
        this.desinences.Subjuntivo.PreteritoImperfectoRa =
            this.desinences.Subjuntivo.PreteritoImperfectoRa.map(d => d.replace(/^i/, 'j'));
        this.desinences.Subjuntivo.PreteritoImperfectoSe =
            this.desinences.Subjuntivo.PreteritoImperfectoSe.map(d => d.replace(/^i/, 'j'));
        this.desinences.Subjuntivo.FuturoImperfecto =
            this.desinences.Subjuntivo.FuturoImperfecto.map(d => d.replace(/^i/, 'j'));
    }
}
exports.traer = traer;
class valer extends temer {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.desinences.Indicativo.Presente[0] =
            `g${this.desinences.Indicativo.Presente[0]}`;
        this.desinences.Indicativo.FuturoImperfecto =
            this.desinences.Indicativo.FuturoImperfecto.map(d => d.replace(/^e/, 'd'));
        this.desinences.Indicativo.CondicionalSimple =
            this.desinences.Indicativo.CondicionalSimple.map(d => d.replace(/^e/, 'd'));
        this.desinences.Subjuntivo.Presente =
            this.desinences.Subjuntivo.Presente.map(d => `g${d}`);
    }
}
exports.valer = valer;
class vencer extends temer {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/c$/, 'z');
    }
    setIndicativoPresente() {
        this.setTable('Indicativo', 'Presente', [
            this.alteredStem,
            ...Array_5.map(() => this.stem)
        ]);
    }
    setSubjuntivoPresente() {
        this.setTable('Subjuntivo', 'Presente', Array_6.map(() => this.alteredStem));
    }
}
exports.vencer = vencer;
class ver extends temer {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/$/, 'e');
        this.desinences.Impersonal.Participio = 'isto';
        this.desinences.Indicativo.PreteritoIndefinido[0] = 'i';
        this.desinences.Indicativo.PreteritoIndefinido[2] = 'io';
        if (region === 'castellano') {
            this.desinences.Indicativo.Presente[4] = 'eis';
        }
        else if (region === 'voseo') {
            this.desinences.Indicativo.Presente[1] = 'es';
        }
        else if (region === 'formal') {
            this.desinences.Indicativo.PreteritoIndefinido[1] = 'io';
        }
    }
    setIndicativoPresente() {
        this.setTable('Indicativo', 'Presente', [
            this.alteredStem,
            ...Array_5.map(() => this.stem)
        ]);
    }
    setIndicativoPreteritoImperfecto() {
        this.setTable('Indicativo', 'PreteritoImperfecto', Array_6.map(() => this.alteredStem));
    }
    setSubjuntivoPresente() {
        this.setTable('Subjuntivo', 'Presente', Array_6.map(() => this.alteredStem));
    }
}
exports.ver = ver;
class volver extends temer {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/(.*)o/, '$1ue');
        this.desinences.Impersonal.Participio = 'to';
    }
    setParticipio() {
        this.participioCompuesto = `${this.stem}${this.desinences.Impersonal.Participio}`.replace(/olv/, 'uel');
        this.table.Impersonal.Participio = this.participioCompuesto;
    }
    setIndicativoPresente() {
        this.setIndicativoPresentePattern125(this.alteredStem, this.alteredStem);
    }
    setSubjuntivoPresente() {
        this.setSubjuntivoPresentePattern0125(this.alteredStem);
    }
}
exports.volver = volver;
class yacer extends temer {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        switch (this.version) {
            case '0':
                this.alteredStem = this.stem.replace(/c$/, 'zc');
                break;
            case '1':
                this.alteredStem = this.stem.replace(/c$/, 'g');
                break;
            case '2':
            default:
                this.alteredStem = this.stem.replace(/c$/, 'zg');
                break;
        }
    }
    setIndicativoPresente() {
        this.setTable('Indicativo', 'Presente', [
            this.alteredStem,
            ...Array_5.map(() => this.stem)
        ]);
    }
    setSubjuntivoPresente() {
        this.setTable('Subjuntivo', 'Presente', Array_6.map(() => this.alteredStem));
    }
    setImperativoAfirmativo() {
        super.setImperativoAfirmativo();
        if (this.version !== '0' && (this.region === 'canarias' || this.region === 'castellano')) {
            this.table.Imperativo.Afirmativo[1] =
                this.table.Imperativo.Afirmativo[1].replace(/ce$/, 'z');
        }
    }
}
exports.yacer = yacer;

},
"irmodels":function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.zurcir = exports.venir = exports.servir = exports.sentir = exports.seguir = exports.salir = exports.reunir = exports.reír = exports.rehuir = exports.rehenchir = exports.pudrir = exports.podrir = exports.plañir = exports.oír = exports.lucir = exports.ir = exports.huir = exports.escribir = exports.erguir = exports.embaír = exports.dormir = exports.distinguir = exports.discernir = exports.dirigir = exports.delinquir = exports.decir = exports.corregir = exports.conducir = exports.cohibir = exports.ceñir = exports.bendecir = exports.balbucir = exports.argüir = exports.adquirir = exports.asir = exports.abrir = exports.partir = void 0;
const basemodel_1 = require("basemodel");
const Array_6 = Array(6).fill('');
const Array_5 = Array(5).fill('');
class partir extends basemodel_1.BaseModel {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.desinences = this.initDesinences(region);
    }
    setParticipio() {
        super.setParticipio();
        const PR = this.attributes['PR'];
        if (PR) {
            const [expression, alteredStem] = PR.split('/');
            this.participioCompuesto = this.participioCompuesto.replace(expression, alteredStem);
            this.table.Impersonal.Participio = this.participioCompuesto;
        }
    }
    initDesinences(region) {
        return {
            Impersonal: {
                Infinitivo: !this.reflexive ? 'ir' : 'irse',
                Gerundio: !this.reflexive ? 'iendo' : 'iéndose',
                Participio: 'ido'
            },
            Indicativo: {
                Presente: ['o',
                    region !== 'voseo' ? (region !== 'formal' ? 'es' : 'e') : 'ís',
                    'e',
                    'imos',
                    region !== 'castellano' ? 'en' : 'ís',
                    'en'],
                PreteritoImperfecto: ['ía',
                    region !== 'formal' ? 'ías' : 'ía',
                    'ía',
                    'íamos',
                    region !== 'castellano' ? 'ían' : 'íais',
                    'ían'],
                PreteritoIndefinido: ['í',
                    region !== 'formal' ? 'iste' : 'ió',
                    'ió',
                    'imos',
                    region !== 'castellano' ? 'ieron' : 'isteis',
                    'ieron'],
                FuturoImperfecto: ['iré',
                    region !== 'formal' ? 'irás' : 'irá',
                    'irá',
                    'iremos',
                    region !== 'castellano' ? 'irán' : 'iréis',
                    'irán'],
                CondicionalSimple: ['iría',
                    region !== 'formal' ? 'irías' : 'iría',
                    'iría',
                    'iríamos',
                    region !== 'castellano' ? 'irían' : 'iríais',
                    'irían']
            },
            Subjuntivo: {
                Presente: ['a',
                    region === 'formal' ? 'a' : 'as',
                    'a',
                    'amos',
                    region === 'castellano' ? 'áis' : 'an',
                    'an'],
                PreteritoImperfectoRa: ['iera',
                    region === 'formal' ? 'iera' : 'ieras',
                    'iera',
                    'iéramos',
                    region === 'castellano' ? 'ierais' : 'ieran',
                    'ieran'],
                PreteritoImperfectoSe: ['iese',
                    region === 'formal' ? 'iese' : 'ieses',
                    'iese',
                    'iésemos',
                    region === 'castellano' ? 'ieseis' : 'iesen',
                    'iesen'],
                FuturoImperfecto: ['iere',
                    region === 'formal' ? 'iere' : 'ieres',
                    'iere',
                    'iéremos',
                    region === 'castellano' ? 'iereis' : 'ieren',
                    'ieren']
            }
        };
    }
}
exports.partir = partir;
class abrir extends partir {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
    }
    setParticipio() {
        this.participioCompuesto = `${this.stem}${this.desinences.Impersonal.Participio}`.replace(/rid/, 'iert');
        this.table.Impersonal.Participio = this.participioCompuesto;
    }
}
exports.abrir = abrir;
class asir extends partir {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.desinences.Indicativo.Presente[0] = 'go';
        this.desinences.Subjuntivo.Presente =
            this.desinences.Subjuntivo.Presente.map(d => `g${d}`);
    }
}
exports.asir = asir;
class adquirir extends partir {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/ir/, 'ier');
    }
    setIndicativoPresente() {
        this.setIndicativoPresentePattern125(this.alteredStem, this.alteredStem);
    }
    setSubjuntivoPresente() {
        this.setSubjuntivoPresentePattern0125(this.alteredStem);
    }
}
exports.adquirir = adquirir;
class argüir extends partir {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/\u00fc/, 'u');
        this.alteredStemArray = Array_6.map(() => this.alteredStem);
        this.desinences.Impersonal.Gerundio = 'yendo';
        [0, 2, 5].forEach(i => this.desinences.Indicativo.Presente[i] =
            `y${this.desinences.Indicativo.Presente[i]}`);
        [2, 5].forEach(i => this.desinences.Indicativo.PreteritoIndefinido[i] =
            this.desinences.Indicativo.PreteritoIndefinido[i].replace(/^i/, 'y'));
        if (region !== 'castellano') {
            this.desinences.Indicativo.Presente[4] =
                `y${this.desinences.Indicativo.Presente[4]}`;
            this.desinences.Indicativo.PreteritoIndefinido[4] =
                this.desinences.Indicativo.PreteritoIndefinido[4].replace(/^i/, 'y');
        }
        if (region === 'formal') {
            this.desinences.Indicativo.PreteritoIndefinido[1] =
                this.desinences.Indicativo.PreteritoIndefinido[1].replace(/^i/, 'y');
        }
        if (region !== 'voseo') {
            this.desinences.Indicativo.Presente[1] =
                `y${this.desinences.Indicativo.Presente[1]}`;
        }
        this.desinences.Subjuntivo.Presente =
            this.desinences.Subjuntivo.Presente.map(d => `y${d}`);
        this.desinences.Subjuntivo.PreteritoImperfectoRa =
            this.desinences.Subjuntivo.PreteritoImperfectoRa.map(d => d.replace(/^i/, 'y'));
        this.desinences.Subjuntivo.PreteritoImperfectoSe =
            this.desinences.Subjuntivo.PreteritoImperfectoSe.map(d => d.replace(/^i/, 'y'));
        this.desinences.Subjuntivo.FuturoImperfecto =
            this.desinences.Subjuntivo.FuturoImperfecto.map(d => d.replace(/^i/, 'y'));
    }
    setGerundio() {
        super.setGerundio(this.alteredStem);
    }
    setIndicativoPresente() {
        this.setIndicativoPresentePattern125(this.alteredStem, this.alteredStem);
    }
    setIndicativoPreteritoIndefinido() {
        this.setIndicativoPreteritoIndefinidoPattern25(this.alteredStem);
    }
    setSubjuntivoPresente() {
        this.setTable('Subjuntivo', 'Presente', this.alteredStemArray);
    }
    setSubjuntivoPreteritoImperfectoRa() {
        this.setTable('Subjuntivo', 'PreteritoImperfectoRa', this.alteredStemArray);
    }
    setSubjuntivoPreteritoImperfectoSe() {
        this.setTable('Subjuntivo', 'PreteritoImperfectoSe', this.alteredStemArray);
    }
    setSubjuntivoFuturoImperfecto() {
        this.setTable('Subjuntivo', 'FuturoImperfecto', this.alteredStemArray);
    }
}
exports.argüir = argüir;
class balbucir extends partir {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/c$/, 'ce');
        this.desinences.Subjuntivo.Presente = ['e',
            region !== 'formal' ? 'es' : 'e',
            'e',
            'emos',
            region !== 'castellano' ? 'en' : 'éis',
            'en'];
    }
    setIndicativoPresente() {
        this.setTable('Indicativo', 'Presente', [
            this.alteredStem,
            ...Array_5.map(() => this.stem)
        ]);
    }
    setSubjuntivoPresente() {
        this.setTable('Subjuntivo', 'Presente', Array_6.map(() => this.alteredStem));
    }
}
exports.balbucir = balbucir;
class bendecir extends partir {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/ec/, '');
        this.alteredStemArray = Array_6.map(() => this.alteredStem);
        this.desinences.Indicativo.PreteritoIndefinido = [
            'e',
            region !== 'formal' ? 'iste' : 'o',
            'o',
            'imos',
            region !== 'castellano' ? 'eron' : 'isteis',
            'eron'
        ];
        this.desinences.Subjuntivo.PreteritoImperfectoRa = [
            'ijera',
            region !== 'formal' ? 'ijeras' : 'ijera',
            'ijera',
            'ijéramos',
            region !== 'castellano' ? 'ijeran' : 'ijerais',
            'ijeran',
        ];
        this.desinences.Subjuntivo.PreteritoImperfectoSe = [
            'ijese',
            region !== 'formal' ? 'ijeses' : 'ijese',
            'ijese',
            'ijésemos',
            region !== 'castellano' ? 'ijesen' : 'ijeseis',
            'ijesen',
        ];
        this.desinences.Subjuntivo.FuturoImperfecto = [
            'ijere',
            region !== 'formal' ? 'ijeres' : 'ijere',
            'ijere',
            'ijéremos',
            region !== 'castellano' ? 'ijeren' : 'ijereis',
            'ijeren',
        ];
    }
    setGerundio() {
        super.setGerundio(this.stem.replace(/dec/, 'dic'));
    }
    setIndicativoPresente() {
        this.setIndicativoPresentePattern125(this.stem.replace(/ec/, 'ig'), this.stem.replace(/(.*)e/, '$1i'));
    }
    setIndicativoPreteritoIndefinido() {
        const alteredStem = this.stem.replace(/ec/, 'ij');
        this.setTable('Indicativo', 'PreteritoIndefinido', Array_6.map(() => alteredStem));
    }
    setSubjuntivoPresente() {
        const alteredStem = this.stem.replace(/ec/, 'ig');
        this.setTable('Subjuntivo', 'Presente', Array_6.map(() => alteredStem));
    }
    setSubjuntivoPreteritoImperfectoRa() {
        this.setTable('Subjuntivo', 'PreteritoImperfectoRa', this.alteredStemArray);
    }
    setSubjuntivoPreteritoImperfectoSe() {
        this.setTable('Subjuntivo', 'PreteritoImperfectoSe', this.alteredStemArray);
    }
    setSubjuntivoFuturoImperfecto() {
        this.setTable('Subjuntivo', 'FuturoImperfecto', this.alteredStemArray);
    }
}
exports.bendecir = bendecir;
class ceñir extends partir {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/(.*)e/, '$1i');
        this.alteredStemArray = Array_6.map(() => this.alteredStem);
        this.desinences.Impersonal.Gerundio = this.desinences.Impersonal.Gerundio.replace(/^i/, '');
        [2, 5].forEach(i => this.desinences.Indicativo.PreteritoIndefinido[i] =
            this.desinences.Indicativo.PreteritoIndefinido[i].replace(/^i/, ''));
        if (region !== 'castellano') {
            this.desinences.Indicativo.PreteritoIndefinido[4] =
                this.desinences.Indicativo.PreteritoIndefinido[4].replace(/^i/, '');
            if (region === 'formal') {
                this.desinences.Indicativo.PreteritoIndefinido[1] =
                    this.desinences.Indicativo.PreteritoIndefinido[1].replace(/^i/, '');
            }
        }
        this.desinences.Subjuntivo.PreteritoImperfectoRa =
            this.desinences.Subjuntivo.PreteritoImperfectoRa.map(d => d.replace(/^i/, ''));
        this.desinences.Subjuntivo.PreteritoImperfectoSe =
            this.desinences.Subjuntivo.PreteritoImperfectoSe.map(d => d.replace(/^i/, ''));
        this.desinences.Subjuntivo.FuturoImperfecto =
            this.desinences.Subjuntivo.FuturoImperfecto.map(d => d.replace(/^i/, ''));
    }
    setGerundio() {
        super.setGerundio(this.alteredStem);
    }
    setIndicativoPresente() {
        this.setIndicativoPresentePattern125(this.alteredStem, this.alteredStem);
    }
    setIndicativoPreteritoIndefinido() {
        this.setIndicativoPreteritoIndefinidoPattern25(this.alteredStem);
    }
    setSubjuntivoPresente() {
        this.setTable('Subjuntivo', 'Presente', this.alteredStemArray);
    }
    setSubjuntivoPreteritoImperfectoRa() {
        this.setTable('Subjuntivo', 'PreteritoImperfectoRa', this.alteredStemArray);
    }
    setSubjuntivoPreteritoImperfectoSe() {
        this.setTable('Subjuntivo', 'PreteritoImperfectoSe', this.alteredStemArray);
    }
    setSubjuntivoFuturoImperfecto() {
        this.setTable('Subjuntivo', 'FuturoImperfecto', this.alteredStemArray);
    }
}
exports.ceñir = ceñir;
class cohibir extends partir {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/(.*)i/, '$1í');
    }
    setIndicativoPresente() {
        this.setIndicativoPresentePattern125(this.alteredStem, this.alteredStem);
    }
    setSubjuntivoPresente() {
        this.setSubjuntivoPresentePattern0125(this.alteredStem);
    }
}
exports.cohibir = cohibir;
class conducir extends partir {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/(.*)c/, '$1zc');
        this.alteredStemArray = Array_6.map(() => this.alteredStem);
        this.secondAlteredStem = this.stem.replace(/(.*)c/, '$1j');
        this.secondAlteredStemArray = Array_6.map(() => this.secondAlteredStem);
        this.desinences.Indicativo.PreteritoIndefinido[0] = 'e';
        this.desinences.Indicativo.PreteritoIndefinido[2] = 'o';
        if (region !== 'castellano') {
            this.desinences.Indicativo.PreteritoIndefinido[4] = 'eron';
            if (region === 'formal') {
                this.desinences.Indicativo.PreteritoIndefinido[1] = 'o';
            }
        }
        this.desinences.Indicativo.PreteritoIndefinido[5] = 'eron';
        this.desinences.Subjuntivo.PreteritoImperfectoRa =
            this.desinences.Subjuntivo.PreteritoImperfectoRa.map(d => d.replace(/i/, ''));
        this.desinences.Subjuntivo.PreteritoImperfectoSe =
            this.desinences.Subjuntivo.PreteritoImperfectoSe.map(d => d.replace(/i/, ''));
        this.desinences.Subjuntivo.FuturoImperfecto =
            this.desinences.Subjuntivo.FuturoImperfecto.map(d => d.replace(/i/, ''));
    }
    setIndicativoPresente() {
        this.setTable('Indicativo', 'Presente', [
            this.alteredStem,
            ...Array_5.map(() => this.stem)
        ]);
    }
    setIndicativoPreteritoIndefinido() {
        this.setTable('Indicativo', 'PreteritoIndefinido', this.secondAlteredStemArray);
    }
    setSubjuntivoPresente() {
        this.setTable('Subjuntivo', 'Presente', this.alteredStemArray);
    }
    setSubjuntivoPreteritoImperfectoRa() {
        this.setTable('Subjuntivo', 'PreteritoImperfectoRa', this.secondAlteredStemArray);
    }
    setSubjuntivoPreteritoImperfectoSe() {
        this.setTable('Subjuntivo', 'PreteritoImperfectoSe', this.secondAlteredStemArray);
    }
    setSubjuntivoFuturoImperfecto() {
        this.setTable('Subjuntivo', 'FuturoImperfecto', this.secondAlteredStemArray);
    }
}
exports.conducir = conducir;
class corregir extends partir {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/(.*)e/, '$1i');
        this.alteredStemArray = Array_6.map(() => this.alteredStem);
        this.secondAlteredStem = this.stem.replace(/eg/, 'ij');
        this.secondAlteredStemArray = Array_6.map(() => this.secondAlteredStem);
    }
    setGerundio() {
        super.setGerundio(this.alteredStem);
    }
    setIndicativoPresente() {
        this.setIndicativoPresentePattern125(this.secondAlteredStem, this.alteredStem);
    }
    setIndicativoPreteritoIndefinido() {
        this.setIndicativoPreteritoIndefinidoPattern25(this.alteredStem);
    }
    setSubjuntivoPresente() {
        this.setTable('Subjuntivo', 'Presente', this.secondAlteredStemArray);
    }
    setSubjuntivoPreteritoImperfectoRa() {
        this.setTable('Subjuntivo', 'PreteritoImperfectoRa', this.alteredStemArray);
    }
    setSubjuntivoPreteritoImperfectoSe() {
        this.setTable('Subjuntivo', 'PreteritoImperfectoSe', this.alteredStemArray);
    }
    setSubjuntivoFuturoImperfecto() {
        this.setTable('Subjuntivo', 'FuturoImperfecto', this.alteredStemArray);
    }
}
exports.corregir = corregir;
class decir extends bendecir {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
    }
    setParticipio() {
        this.participioCompuesto = `${this.stem}${this.desinences.Impersonal.Participio}`.replace(/ecid/, 'ich');
        this.table.Impersonal.Participio = this.participioCompuesto;
    }
    setIndicativoFuturoImperfecto() {
        if (this.version === '2') {
            this.setTable('Indicativo', 'FuturoImperfecto');
        }
        else {
            this.setTable('Indicativo', 'FuturoImperfecto', this.alteredStemArray);
        }
    }
    setIndicativoCondicionalSimple() {
        if (this.version === '2') {
            this.setTable('Indicativo', 'CondicionalSimple');
        }
        else {
            this.setTable('Indicativo', 'CondicionalSimple', this.alteredStemArray);
        }
    }
    setImperativoAfirmativo() {
        super.setImperativoAfirmativo();
        if (this.version === '0') {
            this.setImperativoAfirmativoMono(/(.*)d[ií]ce/, 'di', 'dí');
        }
    }
}
exports.decir = decir;
class delinquir extends partir {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/qu/, 'c');
    }
    setIndicativoPresente() {
        this.setTable('Indicativo', 'Presente', [
            this.alteredStem,
            ...Array_5.map(() => this.stem)
        ]);
    }
    setSubjuntivoPresente() {
        this.setTable('Subjuntivo', 'Presente', Array_6.map(() => this.alteredStem));
    }
}
exports.delinquir = delinquir;
class dirigir extends partir {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/g$/, 'j');
    }
    setIndicativoPresente() {
        this.setTable('Indicativo', 'Presente', [
            this.alteredStem,
            ...Array_5.map(() => this.stem)
        ]);
    }
    setSubjuntivoPresente() {
        this.setTable('Subjuntivo', 'Presente', Array_6.map(() => this.alteredStem));
    }
}
exports.dirigir = dirigir;
class discernir extends partir {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/(.*)e/, '$1ie');
    }
    setIndicativoPresente() {
        this.setIndicativoPresentePattern125(this.alteredStem, this.alteredStem);
    }
    setSubjuntivoPresente() {
        this.setSubjuntivoPresentePattern0125(this.alteredStem);
    }
}
exports.discernir = discernir;
class distinguir extends partir {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/u$/, '');
    }
    setIndicativoPresente() {
        this.setTable('Indicativo', 'Presente', [
            this.alteredStem,
            ...Array_5.map(() => this.stem)
        ]);
    }
    setSubjuntivoPresente() {
        this.setTable('Subjuntivo', 'Presente', Array_6.map(() => this.alteredStem));
    }
}
exports.distinguir = distinguir;
class dormir extends partir {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/(.*)o/, '$1u');
        this.alteredStemArray = Array_6.map(() => this.alteredStem);
        this.secondAlteredStem = this.stem.replace(/(.*)o/, '$1ue');
    }
    setGerundio() {
        super.setGerundio(this.alteredStem);
    }
    setIndicativoPresente() {
        this.setIndicativoPresentePattern125(this.secondAlteredStem, this.secondAlteredStem);
    }
    setIndicativoPreteritoIndefinido() {
        this.setIndicativoPreteritoIndefinidoPattern25(this.alteredStem);
    }
    setSubjuntivoPresente() {
        this.setSubjuntivoPresentePattern0125(this.secondAlteredStem, this.alteredStem);
    }
    setSubjuntivoPreteritoImperfectoRa() {
        this.setTable('Subjuntivo', 'PreteritoImperfectoRa', this.alteredStemArray);
    }
    setSubjuntivoPreteritoImperfectoSe() {
        this.setTable('Subjuntivo', 'PreteritoImperfectoSe', this.alteredStemArray);
    }
    setSubjuntivoFuturoImperfecto() {
        this.setTable('Subjuntivo', 'FuturoImperfecto', this.alteredStemArray);
    }
}
exports.dormir = dormir;
class embaír extends partir {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.desinences.Impersonal.Infinitivo = !this.reflexive ? 'ír' : 'írse';
        this.desinences.Impersonal.Gerundio = !this.reflexive ? 'yendo' : 'yéndose';
        this.desinences.Impersonal.Participio = 'ído';
        this.desinences.Indicativo.Presente[0] = 'yo';
        this.desinences.Indicativo.Presente[3] = 'ímos';
        this.desinences.Indicativo.PreteritoIndefinido = [
            'í',
            region !== 'formal' ? 'íste' : 'yó',
            'yó',
            'ímos',
            region !== 'castellano' ? 'yeron' : 'ísteis',
            'yeron'
        ];
        this.desinences.Subjuntivo.Presente =
            this.desinences.Subjuntivo.Presente.map(d => `y${d}`);
        this.desinences.Subjuntivo.PreteritoImperfectoRa =
            this.desinences.Subjuntivo.PreteritoImperfectoRa.map((d, i) => i === 4 && region === 'castellano' ?
                d.replace(/^ie/, 'yé') :
                d.replace(/^i/, 'y'));
        this.desinences.Subjuntivo.PreteritoImperfectoSe =
            this.desinences.Subjuntivo.PreteritoImperfectoSe.map((d, i) => i === 4 && region === 'castellano' ?
                d.replace(/^ie/, 'yé') :
                d.replace(/^i/, 'y'));
        this.desinences.Subjuntivo.FuturoImperfecto =
            this.desinences.Subjuntivo.FuturoImperfecto.map((d, i) => i === 4 && region === 'castellano' ?
                d.replace(/^ie/, 'yé') :
                d.replace(/^i/, 'y'));
    }
}
exports.embaír = embaír;
class erguir extends partir {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/^(.*)u/, 'y$1');
        this.secondAlteredStem = this.stem.replace(/^e(.*)u/, 'i$1');
        this.thirdAlteredStem = this.stem.replace(/^e/, 'i');
        this.thirdAlteredStemArray = Array_6.map(() => this.thirdAlteredStem);
    }
    setGerundio() {
        super.setGerundio(this.thirdAlteredStem);
    }
    setIndicativoPresente() {
        if (this.version === '0') {
            this.setIndicativoPresentePattern125(this.alteredStem, this.stem.replace(/^/, 'y'));
        }
        else {
            this.setIndicativoPresentePattern125(this.secondAlteredStem, this.thirdAlteredStem);
        }
    }
    setIndicativoPreteritoIndefinido() {
        this.setIndicativoPreteritoIndefinidoPattern25(this.thirdAlteredStem);
    }
    setSubjuntivoPresente() {
        if (this.version === '0') {
            this.setSubjuntivoPresentePattern0125(this.alteredStem, this.secondAlteredStem);
        }
        else {
            this.setSubjuntivoPresentePattern0125(this.secondAlteredStem, this.secondAlteredStem);
        }
    }
    setSubjuntivoPreteritoImperfectoRa() {
        this.setTable('Subjuntivo', 'PreteritoImperfectoRa', this.thirdAlteredStemArray);
    }
    setSubjuntivoPreteritoImperfectoSe() {
        this.setTable('Subjuntivo', 'PreteritoImperfectoSe', this.thirdAlteredStemArray);
    }
    setSubjuntivoFuturoImperfecto() {
        this.setTable('Subjuntivo', 'FuturoImperfecto', this.thirdAlteredStemArray);
    }
    setImperativoAfirmativo() {
        super.setImperativoAfirmativo();
        if (this.region === 'voseo' && this.version === '0') {
            this.table.Imperativo.Afirmativo[1] =
                this.table.Imperativo.Afirmativo[1].replace(/ergu.*/, (match) => match.endsWith('te') ? 'yérguete' : 'yergue');
        }
    }
}
exports.erguir = erguir;
class escribir extends partir {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.participioSecundario = this.attributes.PS;
        this.desinences.Impersonal.Participio = 'to';
    }
    setParticipio() {
        this.participioCompuesto = `${this.stem.replace(/b$/, '')}${this.desinences.Impersonal.Participio}`;
        if (this.participioSecundario) {
            const [searchValue, replaceValue] = this.participioSecundario.split('/');
            this.table.Impersonal.Participio =
                `${this.participioCompuesto}/${this.participioCompuesto.replace(searchValue, replaceValue)}`;
        }
        else {
            this.table.Impersonal.Participio = this.participioCompuesto;
        }
    }
}
exports.escribir = escribir;
class huir extends partir {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.desinences.Impersonal.Gerundio = this.desinences.Impersonal.Gerundio.replace(/^i/, 'y');
        [0, 2, 5].forEach(i => this.desinences.Indicativo.Presente[i] =
            `y${this.desinences.Indicativo.Presente[i]}`);
        [2, 5].forEach(i => this.desinences.Indicativo.PreteritoIndefinido[i] =
            this.desinences.Indicativo.PreteritoIndefinido[i].replace(/^i/, 'y'));
        this.desinences.Subjuntivo.Presente =
            this.desinences.Subjuntivo.Presente.map(d => `y${d}`);
        switch (region) {
            case 'castellano':
                this.desinences.Indicativo.Presente[1] =
                    `y${this.desinences.Indicativo.Presente[1]}`;
                break;
            case 'formal':
                this.desinences.Indicativo.PreteritoIndefinido[1] =
                    this.desinences.Indicativo.PreteritoIndefinido[1].replace(/i/, 'y');
            case 'canarias':
                this.desinences.Indicativo.Presente[1] =
                    `y${this.desinences.Indicativo.Presente[1]}`;
            case 'voseo':
                this.desinences.Indicativo.Presente[4] =
                    `y${this.desinences.Indicativo.Presente[4]}`;
                this.desinences.Indicativo.PreteritoIndefinido[4] =
                    this.desinences.Indicativo.PreteritoIndefinido[4].replace(/i/, 'y');
        }
        this.desinences.Subjuntivo.PreteritoImperfectoRa =
            this.desinences.Subjuntivo.PreteritoImperfectoRa.map(d => d.replace(/^i/, 'y'));
        this.desinences.Subjuntivo.PreteritoImperfectoSe =
            this.desinences.Subjuntivo.PreteritoImperfectoSe.map(d => d.replace(/^i/, 'y'));
        this.desinences.Subjuntivo.FuturoImperfecto =
            this.desinences.Subjuntivo.FuturoImperfecto.map(d => d.replace(/^i/, 'y'));
        if (typeof this.attributes['M'] !== 'undefined' && this.attributes['M'] === 'true') {
            if (region === 'voseo') {
                this.desinences.Indicativo.Presente[1] = 'is';
            }
            if (region === 'castellano') {
                this.desinences.Indicativo.Presente[4] = 'is';
            }
            this.desinences.Indicativo.PreteritoIndefinido[0] = 'i';
        }
    }
}
exports.huir = huir;
class ir extends partir {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.desinences.Impersonal.Gerundio = !this.reflexive ? 'yendo' : 'yéndose';
        this.desinences.Indicativo.Presente = ['oy',
            region !== 'formal' ? 'as' : 'a',
            'a',
            'amos',
            region !== 'castellano' ? 'an' : 'ais',
            'an'
        ];
        this.desinences.Indicativo.PreteritoImperfecto[3] =
            this.desinences.Indicativo.PreteritoImperfecto[3].replace(/./, 'íb');
        [0, 1, 2, 4, 5].forEach(i => this.desinences.Indicativo.PreteritoImperfecto[i] =
            this.desinences.Indicativo.PreteritoImperfecto[i].replace(/./, 'ib'));
        this.desinences.Indicativo.PreteritoIndefinido = ['i',
            region !== 'formal' ? 'iste' : 'e',
            'e',
            'imos',
            region !== 'castellano' ? 'eron' : 'isteis',
            'eron'
        ];
        this.desinences.Subjuntivo.PreteritoImperfectoRa =
            this.desinences.Subjuntivo.PreteritoImperfectoRa.map(d => d.replace(/^./, ''));
        this.desinences.Subjuntivo.PreteritoImperfectoSe =
            this.desinences.Subjuntivo.PreteritoImperfectoSe.map(d => d.replace(/^./, ''));
        this.desinences.Subjuntivo.FuturoImperfecto =
            this.desinences.Subjuntivo.FuturoImperfecto.map(d => d.replace(/^./, ''));
    }
    setIndicativoPresente() {
        this.setTable('Indicativo', 'Presente', Array_6.map(() => 'v'));
    }
    setIndicativoPreteritoIndefinido() {
        this.setTable('Indicativo', 'PreteritoIndefinido', Array_6.map(() => 'fu'));
    }
    setSubjuntivoPresente() {
        this.setTable('Subjuntivo', 'Presente', Array_6.map(() => 'vay'));
    }
    setSubjuntivoPreteritoImperfectoRa() {
        this.setTable('Subjuntivo', 'PreteritoImperfectoRa', Array_6.map(() => 'fu'));
    }
    setSubjuntivoPreteritoImperfectoSe() {
        this.setTable('Subjuntivo', 'PreteritoImperfectoSe', Array_6.map(() => 'fu'));
    }
    setSubjuntivoFuturoImperfecto() {
        this.setTable('Subjuntivo', 'FuturoImperfecto', Array_6.map(() => 'fu'));
    }
    setImperativoAfirmativo() {
        super.setImperativoAfirmativo();
        switch (this.region) {
            case 'voseo':
                this.table.Imperativo.Afirmativo[1] =
                    this.table.Imperativo.Afirmativo[1].replace(/(.*)va.*/, (m, p) => m.endsWith('te') ? `${p}andate` : `${p}andá`);
                break;
            case 'castellano':
                this.table.Imperativo.Afirmativo[4] = this.table.Imperativo.Afirmativo[4].replace(/í/, 'id');
            case 'canarias':
                this.table.Imperativo.Afirmativo[1] = this.table.Imperativo.Afirmativo[1].replace(/a/, 'e');
                break;
            default:
                break;
        }
    }
}
exports.ir = ir;
class lucir extends partir {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/(.*)c/, '$1zc');
    }
    setIndicativoPresente() {
        this.setTable('Indicativo', 'Presente', [
            this.alteredStem,
            ...Array_5.map(() => this.stem)
        ]);
    }
    setSubjuntivoPresente() {
        this.setTable('Subjuntivo', 'Presente', Array_6.map(() => this.alteredStem));
    }
}
exports.lucir = lucir;
class oír extends partir {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.desinences.Impersonal.Infinitivo = 'ír';
        this.desinences.Impersonal.Gerundio = 'yendo';
        this.desinences.Impersonal.Participio = 'ído';
        this.desinences.Indicativo.Presente[0] = 'igo';
        this.desinences.Indicativo.Presente[3] = 'ímos';
        [1, 2, 5].forEach(i => this.desinences.Indicativo.Presente[i] =
            this.desinences.Indicativo.Presente[i].replace(/^e/, 'ye'));
        if (region !== 'castellano') {
            this.desinences.Indicativo.Presente[4] =
                this.desinences.Indicativo.Presente[4].replace(/^e/, 'ye');
        }
        this.desinences.Indicativo.PreteritoIndefinido = [
            'í',
            region !== 'formal' ? 'íste' : 'yó',
            'yó',
            'ímos',
            region !== 'castellano' ? 'yeron' : 'ísteis',
            'yeron'
        ];
        this.desinences.Subjuntivo.Presente =
            this.desinences.Subjuntivo.Presente.map(d => `ig${d}`);
        this.desinences.Subjuntivo.PreteritoImperfectoRa =
            this.desinences.Subjuntivo.PreteritoImperfectoRa.map(d => d.replace(/^i/, 'y'));
        this.desinences.Subjuntivo.PreteritoImperfectoSe =
            this.desinences.Subjuntivo.PreteritoImperfectoSe.map(d => d.replace(/^i/, 'y'));
        this.desinences.Subjuntivo.FuturoImperfecto =
            this.desinences.Subjuntivo.FuturoImperfecto.map(d => d.replace(/^i/, 'y'));
    }
}
exports.oír = oír;
class plañir extends partir {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.desinences.Impersonal.Gerundio = this.desinences.Impersonal.Gerundio.replace(/^i/, '');
        [2, 5].forEach(i => this.desinences.Indicativo.PreteritoIndefinido[i] =
            this.desinences.Indicativo.PreteritoIndefinido[i].replace(/^i/, ''));
        if (region !== 'castellano') {
            this.desinences.Indicativo.PreteritoIndefinido[4] =
                this.desinences.Indicativo.PreteritoIndefinido[4].replace(/^i/, '');
            if (region === 'formal') {
                this.desinences.Indicativo.PreteritoIndefinido[1] =
                    this.desinences.Indicativo.PreteritoIndefinido[1].replace(/^i/, '');
            }
        }
        this.desinences.Subjuntivo.Presente =
            this.desinences.Subjuntivo.Presente.map(d => d.replace(/^i/, ''));
        this.desinences.Subjuntivo.PreteritoImperfectoRa =
            this.desinences.Subjuntivo.PreteritoImperfectoRa.map(d => d.replace(/^i/, ''));
        this.desinences.Subjuntivo.PreteritoImperfectoSe =
            this.desinences.Subjuntivo.PreteritoImperfectoSe.map(d => d.replace(/^i/, ''));
        this.desinences.Subjuntivo.FuturoImperfecto =
            this.desinences.Subjuntivo.FuturoImperfecto.map(d => d.replace(/^i/, ''));
    }
}
exports.plañir = plañir;
class podrir extends partir {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/o/, 'u');
        this.alteredStemArray = Array_6.map(() => this.alteredStem);
    }
    setGerundio() {
        super.setGerundio(this.alteredStem);
    }
    setIndicativoPresente() {
        if (this.version === '0') {
            this.setTable('Indicativo', 'Presente', Array_6.map(() => this.alteredStem));
        }
        else {
            if (this.region === 'castellano') {
                this.setTable('Indicativo', 'Presente', [
                    this.alteredStem,
                    this.alteredStem,
                    this.alteredStem,
                    this.stem,
                    this.stem,
                    this.alteredStem
                ]);
            }
            else {
                this.setTable('Indicativo', 'Presente', [
                    this.alteredStem,
                    this.alteredStem,
                    this.alteredStem,
                    this.stem,
                    this.alteredStem,
                    this.alteredStem
                ]);
            }
        }
    }
    setIndicativoPreteritoImperfecto() {
        if (this.version === '0') {
            this.setTable('Indicativo', 'PreteritoImperfecto', this.alteredStemArray);
        }
        else {
            this.setTable('Indicativo', 'PreteritoImperfecto');
        }
    }
    setIndicativoPreteritoIndefinido() {
        if (this.version === '0') {
            this.setTable('Indicativo', 'PreteritoIndefinido', this.alteredStemArray);
        }
        else {
            this.setTable('Indicativo', 'PreteritoIndefinido');
        }
    }
    setIndicativoFuturoImperfecto() {
        if (this.version === '0') {
            this.setTable('Indicativo', 'FuturoImperfecto', this.alteredStemArray);
        }
        else {
            this.setTable('Indicativo', 'FuturoImperfecto');
        }
    }
    setIndicativoCondicionalSimple() {
        if (this.version === '0') {
            this.setTable('Indicativo', 'CondicionalSimple', this.alteredStemArray);
        }
        else {
            this.setTable('Indicativo', 'CondicionalSimple');
        }
    }
    setSubjuntivoPresente() {
        this.setTable('Subjuntivo', 'Presente', this.alteredStemArray);
    }
    setSubjuntivoPreteritoImperfectoRa() {
        this.setTable('Subjuntivo', 'PreteritoImperfectoRa', this.alteredStemArray);
    }
    setSubjuntivoPreteritoImperfectoSe() {
        this.setTable('Subjuntivo', 'PreteritoImperfectoSe', this.alteredStemArray);
    }
    setSubjuntivoFuturoImperfecto() {
        this.setTable('Subjuntivo', 'FuturoImperfecto', this.alteredStemArray);
    }
    setImperativoAfirmativo() {
        super.setImperativoAfirmativo();
        switch (this.region) {
            case 'castellano':
                if (this.version === '0') {
                    this.table.Imperativo.Afirmativo[4] =
                        this.table.Imperativo.Afirmativo[4].replace(/pod/, 'pud');
                }
                break;
            case 'voseo':
                if (this.version !== '0') {
                    this.table.Imperativo.Afirmativo[1] =
                        this.table.Imperativo.Afirmativo[1].replace(/pud/, 'pod');
                }
        }
    }
}
exports.podrir = podrir;
class pudrir extends partir {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/u/, 'o');
        this.alteredStemArray = Array_6.map(() => this.alteredStem);
    }
    setParticipio() {
        this.participioCompuesto = `${this.alteredStem}${this.desinences.Impersonal.Participio}`;
        this.table.Impersonal.Participio = this.participioCompuesto;
    }
    setIndicativoPresente() {
        if (this.version === '0') {
            this.setTable('Indicativo', 'Presente');
        }
        else {
            if (this.region === 'castellano') {
                this.setTable('Indicativo', 'Presente', [
                    this.stem,
                    this.stem,
                    this.stem,
                    this.alteredStem,
                    this.alteredStem,
                    this.stem
                ]);
            }
            else {
                this.setTable('Indicativo', 'Presente', [
                    this.stem,
                    this.stem,
                    this.stem,
                    this.alteredStem,
                    this.stem,
                    this.stem
                ]);
            }
        }
    }
    setIndicativoPreteritoImperfecto() {
        if (this.version === '0') {
            this.setTable('Indicativo', 'PreteritoImperfecto');
        }
        else {
            this.setTable('Indicativo', 'PreteritoImperfecto', this.alteredStemArray);
        }
    }
    setIndicativoPreteritoIndefinido() {
        if (this.version === '0') {
            this.setTable('Indicativo', 'PreteritoIndefinido');
        }
        else {
            this.setTable('Indicativo', 'PreteritoIndefinido', this.alteredStemArray);
        }
    }
    setIndicativoFuturoImperfecto() {
        if (this.version === '0') {
            this.setTable('Indicativo', 'FuturoImperfecto');
        }
        else {
            this.setTable('Indicativo', 'FuturoImperfecto', this.alteredStemArray);
        }
    }
    setIndicativoCondicionalSimple() {
        if (this.version === '0') {
            this.setTable('Indicativo', 'CondicionalSimple');
        }
        else {
            this.setTable('Indicativo', 'CondicionalSimple', this.alteredStemArray);
        }
    }
    setImperativoAfirmativo() {
        super.setImperativoAfirmativo();
        if (this.version !== '0') {
            switch (this.region) {
                case 'castellano':
                    this.table.Imperativo.Afirmativo[4] =
                        this.table.Imperativo.Afirmativo[4].replace(/pud/, 'pod');
                    break;
                case 'voseo':
                    this.table.Imperativo.Afirmativo[1] =
                        this.table.Imperativo.Afirmativo[1].replace(/pud/, 'pod');
            }
        }
    }
}
exports.pudrir = pudrir;
class rehenchir extends partir {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/(.*)e/, '$1i');
        this.alteredStemArray = Array_6.map(() => this.alteredStem);
        this.secondAlteredStem = this.stem.replace(/(.*)[ei]/, '$1í');
    }
    setGerundio() {
        super.setGerundio(this.alteredStem);
    }
    setIndicativoPresente() {
        this.setIndicativoPresentePattern125(this.secondAlteredStem, this.secondAlteredStem);
    }
    setSubjuntivoPresente() {
        this.setSubjuntivoPresentePattern0125(this.secondAlteredStem, this.alteredStem);
    }
    setIndicativoPreteritoIndefinido() {
        this.setIndicativoPreteritoIndefinidoPattern25(this.alteredStem);
    }
    setSubjuntivoPreteritoImperfectoRa() {
        this.setTable('Subjuntivo', 'PreteritoImperfectoRa', this.alteredStemArray);
    }
    setSubjuntivoPreteritoImperfectoSe() {
        this.setTable('Subjuntivo', 'PreteritoImperfectoSe', this.alteredStemArray);
    }
    setSubjuntivoFuturoImperfecto() {
        this.setTable('Subjuntivo', 'FuturoImperfecto', this.alteredStemArray);
    }
}
exports.rehenchir = rehenchir;
class rehuir extends huir {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/u/, 'ú');
    }
    setIndicativoPresente() {
        this.setIndicativoPresentePattern125(this.alteredStem, this.alteredStem);
    }
    setSubjuntivoPresente() {
        this.setSubjuntivoPresentePattern0125(this.alteredStem);
    }
}
exports.rehuir = rehuir;
class reír extends partir {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/e$/, '');
        this.alteredStemArray = Array_6.map(() => this.alteredStem);
        this.secondAlteredStem = this.stem.replace(/e$/, 'í');
        const is2010 = typeof this.attributes['M'] !== 'undefined' &&
            this.attributes['M'] === 'true';
        this.desinences.Impersonal.Infinitivo = !this.reflexive ? 'ír' : 'írse';
        this.desinences.Impersonal.Participio = 'ído';
        this.desinences.Indicativo.Presente[3] = 'ímos';
        this.desinences.Indicativo.PreteritoIndefinido = [
            'í',
            region !== 'formal' ? 'íste' : is2010 ? 'io' : 'ió',
            is2010 ? 'io' : 'ió',
            'ímos',
            region !== 'castellano' ? 'ieron' : 'ísteis',
            'ieron'
        ];
        if (is2010 && region === 'castellano') {
            this.desinences.Subjuntivo.Presente[4] = 'ais';
        }
    }
    setGerundio() {
        super.setGerundio(this.alteredStem);
    }
    setIndicativoPresente() {
        this.setIndicativoPresentePattern125(this.secondAlteredStem, this.secondAlteredStem);
    }
    setIndicativoPreteritoIndefinido() {
        this.setIndicativoPreteritoIndefinidoPattern25(this.alteredStem);
    }
    setSubjuntivoPresente() {
        const localAltered = this.stem.replace(/e$/, 'i');
        this.setSubjuntivoPresentePattern0125(this.secondAlteredStem, localAltered);
    }
    setSubjuntivoPreteritoImperfectoRa() {
        this.setTable('Subjuntivo', 'PreteritoImperfectoRa', this.alteredStemArray);
    }
    setSubjuntivoPreteritoImperfectoSe() {
        this.setTable('Subjuntivo', 'PreteritoImperfectoSe', this.alteredStemArray);
    }
    setSubjuntivoFuturoImperfecto() {
        this.setTable('Subjuntivo', 'FuturoImperfecto', this.alteredStemArray);
    }
}
exports.reír = reír;
class reunir extends partir {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/u/, 'ú');
    }
    setIndicativoPresente() {
        this.setIndicativoPresentePattern125(this.alteredStem, this.alteredStem);
    }
    setSubjuntivoPresente() {
        this.setSubjuntivoPresentePattern0125(this.alteredStem);
    }
}
exports.reunir = reunir;
class salir extends partir {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        const alteredStem = this.stem.replace(/$/, 'd');
        this.alteredStemArray = Array_6.map(() => alteredStem);
        this.desinences.Indicativo.Presente[0] =
            `g${this.desinences.Indicativo.Presente[0]}`;
        this.desinences.Indicativo.FuturoImperfecto =
            this.desinences.Indicativo.FuturoImperfecto.map(d => d.replace(/^i/, ''));
        this.desinences.Indicativo.CondicionalSimple =
            this.desinences.Indicativo.CondicionalSimple.map(d => d.replace(/^i/, ''));
        this.desinences.Subjuntivo.Presente =
            this.desinences.Subjuntivo.Presente.map(d => `g${d}`);
    }
    setIndicativoFuturoImperfecto() {
        this.setTable('Indicativo', 'FuturoImperfecto', this.alteredStemArray);
    }
    setIndicativoCondicionalSimple() {
        this.setTable('Indicativo', 'CondicionalSimple', this.alteredStemArray);
    }
    setImperativoAfirmativo() {
        super.setImperativoAfirmativo();
        this.setImperativoAfirmativoMono(/(.*)s[aá]le/, 'sal', 'sal');
    }
}
exports.salir = salir;
class seguir extends partir {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/(.*)e/, '$1i');
        this.alteredStemArray = Array_6.map(() => this.alteredStem);
        this.secondAlteredStem = this.stem.replace(/(.*)egu/, '$1ig');
        this.secondAlteredStemArray = Array_6.map(() => this.secondAlteredStem);
    }
    setGerundio() {
        super.setGerundio(this.alteredStem);
    }
    setIndicativoPresente() {
        this.setIndicativoPresentePattern125(this.secondAlteredStem, this.alteredStem);
    }
    setIndicativoPreteritoIndefinido() {
        this.setIndicativoPreteritoIndefinidoPattern25(this.alteredStem);
    }
    setSubjuntivoPresente() {
        this.setTable('Subjuntivo', 'Presente', this.secondAlteredStemArray);
    }
    setSubjuntivoPreteritoImperfectoRa() {
        this.setTable('Subjuntivo', 'PreteritoImperfectoRa', this.alteredStemArray);
    }
    setSubjuntivoPreteritoImperfectoSe() {
        this.setTable('Subjuntivo', 'PreteritoImperfectoSe', this.alteredStemArray);
    }
    setSubjuntivoFuturoImperfecto() {
        this.setTable('Subjuntivo', 'FuturoImperfecto', this.alteredStemArray);
    }
}
exports.seguir = seguir;
class sentir extends partir {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/(.*)e/, '$1i');
        this.alteredStemArray = Array_6.map(() => this.alteredStem);
        this.secondAlteredStem = this.stem.replace(/(.*)e/, '$1ie');
    }
    setGerundio() {
        super.setGerundio(this.alteredStem);
    }
    setIndicativoPresente() {
        this.setIndicativoPresentePattern125(this.secondAlteredStem, this.secondAlteredStem);
    }
    setIndicativoPreteritoIndefinido() {
        this.setIndicativoPreteritoIndefinidoPattern25(this.alteredStem);
    }
    setSubjuntivoPresente() {
        this.setSubjuntivoPresentePattern0125(this.secondAlteredStem, this.alteredStem);
    }
    setSubjuntivoPreteritoImperfectoRa() {
        this.setTable('Subjuntivo', 'PreteritoImperfectoRa', this.alteredStemArray);
    }
    setSubjuntivoPreteritoImperfectoSe() {
        this.setTable('Subjuntivo', 'PreteritoImperfectoSe', this.alteredStemArray);
    }
    setSubjuntivoFuturoImperfecto() {
        this.setTable('Subjuntivo', 'FuturoImperfecto', this.alteredStemArray);
    }
}
exports.sentir = sentir;
class servir extends partir {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/(.*)e/, '$1i');
        this.alteredStemArray = Array_6.map(() => this.alteredStem);
    }
    setGerundio() {
        super.setGerundio(this.alteredStem);
    }
    setIndicativoPresente() {
        this.setIndicativoPresentePattern125(this.alteredStem, this.alteredStem);
    }
    setIndicativoPreteritoIndefinido() {
        this.setIndicativoPreteritoIndefinidoPattern25(this.alteredStem);
    }
    setSubjuntivoPresente() {
        this.setTable('Subjuntivo', 'Presente', this.alteredStemArray);
    }
    setSubjuntivoPreteritoImperfectoRa() {
        this.setTable('Subjuntivo', 'PreteritoImperfectoRa', this.alteredStemArray);
    }
    setSubjuntivoPreteritoImperfectoSe() {
        this.setTable('Subjuntivo', 'PreteritoImperfectoSe', this.alteredStemArray);
    }
    setSubjuntivoFuturoImperfecto() {
        this.setTable('Subjuntivo', 'FuturoImperfecto', this.alteredStemArray);
    }
}
exports.servir = servir;
class venir extends partir {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/en$/, 'ien');
        this.secondAlteredStem = this.stem.replace(/en$/, 'in');
        this.secondAlteredStemArray = Array_6.map(() => this.secondAlteredStem);
        this.desinences.Indicativo.Presente[0] =
            `g${this.desinences.Indicativo.Presente[0]}`;
        this.desinences.Indicativo.PreteritoIndefinido[0] = 'e';
        if (region === 'formal') {
            this.desinences.Indicativo.PreteritoIndefinido[1] = 'o';
        }
        this.desinences.Indicativo.PreteritoIndefinido[2] = 'o';
        this.desinences.Indicativo.CondicionalSimple =
            this.desinences.Indicativo.CondicionalSimple.map(d => d.replace(/^i/, ''));
        this.desinences.Indicativo.FuturoImperfecto =
            this.desinences.Indicativo.FuturoImperfecto.map(d => d.replace(/^i/, ''));
        this.desinences.Subjuntivo.Presente =
            this.desinences.Subjuntivo.Presente.map(d => `g${d}`);
    }
    setGerundio() {
        super.setGerundio(this.secondAlteredStem);
    }
    setIndicativoPresente() {
        this.setIndicativoPresentePattern125(this.stem, this.alteredStem);
    }
    setIndicativoPreteritoIndefinido() {
        this.setTable('Indicativo', 'PreteritoIndefinido', this.secondAlteredStemArray);
    }
    setIndicativoFuturoImperfecto() {
        this.setTable('Indicativo', 'FuturoImperfecto', Array_6.map(() => `${this.stem}d`));
    }
    setIndicativoCondicionalSimple() {
        this.setTable('Indicativo', 'CondicionalSimple', Array_6.map(() => `${this.stem}d`));
    }
    setSubjuntivoPreteritoImperfectoRa() {
        this.setTable('Subjuntivo', 'PreteritoImperfectoRa', this.secondAlteredStemArray);
    }
    setSubjuntivoPreteritoImperfectoSe() {
        this.setTable('Subjuntivo', 'PreteritoImperfectoSe', this.secondAlteredStemArray);
    }
    setSubjuntivoFuturoImperfecto() {
        this.setTable('Subjuntivo', 'FuturoImperfecto', this.secondAlteredStemArray);
    }
    setImperativoAfirmativo() {
        super.setImperativoAfirmativo();
        this.setImperativoAfirmativoMono(/(.*)vi[eé]ne/, 'ven', 'vén');
    }
}
exports.venir = venir;
class zurcir extends partir {
    constructor(verb, region, attributes) {
        super(verb, region, attributes);
        this.alteredStem = this.stem.replace(/c$/, 'z');
        this.alteredStemArray = Array_6.map(() => this.alteredStem);
    }
    setIndicativoPresente() {
        this.setTable('Indicativo', 'Presente', [
            this.alteredStem,
            ...Array_5.map(() => this.stem)
        ]);
    }
    setSubjuntivoPresente() {
        this.setTable('Subjuntivo', 'Presente', this.alteredStemArray);
    }
}
exports.zurcir = zurcir;

},
"basemodel":function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseModel = exports.SUBJUNTIVO_COMP_KEYS = exports.INDICATIVO_COMP_KEYS = exports.SUBJUNTIVO_SIMPLE_KEYS = exports.INDICATIVO_SIMPLE_KEYS = void 0;
const stringutils_1 = require("stringutils");
const NO_IMPERATIVO_AFIRMATIVO = [
    'imper',
    'tercio',
    'terciop',
    'bimorfop',
    'omorfo',
    'osmorfo',
    'ogmorfo'
];
exports.INDICATIVO_SIMPLE_KEYS = [
    'Presente',
    'PreteritoImperfecto',
    'PreteritoIndefinido',
    'FuturoImperfecto',
    'CondicionalSimple'
];
exports.SUBJUNTIVO_SIMPLE_KEYS = [
    'Presente',
    'PreteritoImperfectoRa',
    'PreteritoImperfectoSe',
    'FuturoImperfecto'
];
exports.INDICATIVO_COMP_KEYS = [
    'PreteritoPerfecto',
    'PreteritoPluscuamperfecto',
    'PreteritoAnterior',
    'FuturoPerfecto',
    'CondicionalCompuesto'
];
exports.SUBJUNTIVO_COMP_KEYS = [
    'PreteritoPerfecto',
    'PreteritoPluscuamperfectoRa',
    'PreteritoPluscuamperfectoSe',
    'FuturoPerfecto'
];
const NO_IMPERATIVO_NEGATIVO = ['imper', 'tercio', 'terciop', 'bimorfop', 'ogmorfo'];
const DASH6 = '------';
class BaseModel {
    constructor(verb, region, attributes) {
        this.stem = '';
        this.participioCompuesto = '';
        this.verb = verb;
        this.reflexive = verb.endsWith('se');
        this.stem = verb.replace(this.reflexive ? /....$/ : /..$/, '');
        this.region = region;
        this.attributes = attributes;
        this.defectiveAttributes = attributes['D'];
        this.version = (attributes.V ? attributes.V : '0');
        this.auxHaber = this.initAuxiliaryHaber(region);
        this.reflexPronouns = (() => [
            'me',
            region !== 'formal' ? 'te' : 'se',
            'se',
            'nos',
            region !== 'castellano' ? 'se' : 'os',
            'se'
        ])();
        this.table = {
            Impersonal: {
                Infinitivo: '', Gerundio: '', Participio: ''
            },
            Indicativo: {
                Presente: [],
                PreteritoImperfecto: [],
                PreteritoIndefinido: [],
                FuturoImperfecto: [],
                CondicionalSimple: [],
                PreteritoPerfecto: [],
                PreteritoPluscuamperfecto: [],
                PreteritoAnterior: [],
                FuturoPerfecto: [],
                CondicionalCompuesto: []
            },
            Subjuntivo: {
                Presente: [],
                PreteritoImperfectoRa: [],
                PreteritoImperfectoSe: [],
                FuturoImperfecto: [],
                PreteritoPerfecto: [],
                PreteritoPluscuamperfectoRa: [],
                PreteritoPluscuamperfectoSe: [],
                FuturoPerfecto: []
            },
            Imperativo: {
                Afirmativo: Array.from(DASH6),
                Negativo: Array.from(DASH6)
            }
        };
        this.desinences = {
            Impersonal: {
                Infinitivo: '', Gerundio: '', Participio: ''
            },
            Indicativo: {
                Presente: [],
                PreteritoImperfecto: [],
                PreteritoIndefinido: [],
                FuturoImperfecto: [],
                CondicionalSimple: []
            },
            Subjuntivo: {
                Presente: [],
                PreteritoImperfectoRa: [],
                PreteritoImperfectoSe: [],
                FuturoImperfecto: []
            }
        };
    }
    initAuxiliaryHaber(region) {
        return {
            Indicativo: {
                PreteritoPerfecto: ['he',
                    region !== 'formal' ? 'has' : 'ha',
                    'ha',
                    'hemos',
                    region !== 'castellano' ? 'han' : 'habéis',
                    'han'],
                PreteritoPluscuamperfecto: ['había',
                    region !== 'formal' ? 'habías' : 'había',
                    'había',
                    'habíamos',
                    region !== 'castellano' ? 'habían' : 'habíais',
                    'habían'],
                PreteritoAnterior: ['hube',
                    region !== 'formal' ? 'hubiste' : 'hubo',
                    'hubo',
                    'hubimos',
                    region !== 'castellano' ? 'hubieron' : 'hubisteis',
                    'hubieron'],
                FuturoPerfecto: ['habré',
                    region !== 'formal' ? 'habrás' : 'habrá',
                    'habrá',
                    'habremos',
                    region !== 'castellano' ? 'habrán' : 'habréis',
                    'habrán'],
                CondicionalCompuesto: ['habría',
                    region !== 'formal' ? 'habrías' : 'habría',
                    'habría',
                    'habríamos',
                    region !== 'castellano' ? 'habrían' : 'habríais',
                    'habrían']
            },
            Subjuntivo: {
                PreteritoPerfecto: ['haya',
                    region !== 'formal' ? 'hayas' : 'haya',
                    'haya',
                    'hayamos',
                    region !== 'castellano' ? 'hayan' : 'hayáis',
                    'hayan'],
                PreteritoPluscuamperfectoRa: ['hubiera',
                    region !== 'formal' ? 'hubieras' : 'hubiera',
                    'hubiera',
                    'hubiéramos',
                    region !== 'castellano' ? 'hubieran' : 'hubierais',
                    'hubieran'],
                PreteritoPluscuamperfectoSe: ['hubiese',
                    region !== 'formal' ? 'hubieses' : 'hubiese',
                    'hubiese',
                    'hubiésemos',
                    region !== 'castellano' ? 'hubiesen' : 'hubieseis',
                    'hubiesen'],
                FuturoPerfecto: ['hubiere',
                    region !== 'formal' ? 'hubieres' : 'hubiere',
                    'hubiere',
                    'hubiéremos',
                    region !== 'castellano' ? 'hubieren' : 'hubiereis',
                    'hubieren']
            }
        };
    }
    getConjugation() {
        this.setInfinitivo();
        this.setGerundio();
        this.setParticipio();
        this.setIndicativoPresente();
        this.setIndicativoPreteritoImperfecto();
        this.setIndicativoPreteritoIndefinido();
        this.setIndicativoFuturoImperfecto();
        this.setIndicativoCondicionalSimple();
        this.setSubjuntivoPresente();
        this.setSubjuntivoPreteritoImperfectoRa();
        this.setSubjuntivoPreteritoImperfectoSe();
        this.setSubjuntivoFuturoImperfecto();
        this.setCompuestos();
        this.setImperativoAfirmativo();
        this.setImperativoNegativo();
        this.applyDefectiveAttributes();
        return this.table;
    }
    setInfinitivo() {
        this.table.Impersonal.Infinitivo =
            `${this.stem}${this.desinences.Impersonal.Infinitivo}`;
    }
    setGerundio(root) {
        this.table.Impersonal.Gerundio =
            `${root ? root : this.stem}${this.desinences.Impersonal.Gerundio}`;
    }
    setParticipio() {
        this.participioCompuesto = `${this.stem}${this.desinences.Impersonal.Participio}`;
        this.table.Impersonal.Participio = this.participioCompuesto;
    }
    setTable(mode, key, roots) {
        if (mode === 'Indicativo') {
            this.table[mode][key] = this.desinences[mode][key]
                .map((desinence, index) => `${this.reflexive ? this.reflexPronouns[index] : ''} ${roots ?
                roots[index] : this.stem}${desinence}`.trim());
        }
        if (mode === 'Subjuntivo') {
            this.table[mode][key] = this.desinences[mode][key]
                .map((desinence, index) => `${this.reflexive ? this.reflexPronouns[index] : ''} ${roots ?
                roots[index] : this.stem}${desinence}`.trim());
        }
    }
    setIndicativoPresente() {
        this.setTable('Indicativo', 'Presente');
    }
    setIndicativoPreteritoImperfecto() {
        this.setTable('Indicativo', 'PreteritoImperfecto');
    }
    setIndicativoPreteritoIndefinido() {
        this.setTable('Indicativo', 'PreteritoIndefinido');
    }
    setIndicativoFuturoImperfecto() {
        this.setTable('Indicativo', 'FuturoImperfecto');
    }
    setIndicativoCondicionalSimple() {
        this.setTable('Indicativo', 'CondicionalSimple');
    }
    setSubjuntivoPresente() {
        this.setTable('Subjuntivo', 'Presente');
    }
    setSubjuntivoPreteritoImperfectoRa() {
        this.setTable('Subjuntivo', 'PreteritoImperfectoRa');
    }
    setSubjuntivoPreteritoImperfectoSe() {
        this.setTable('Subjuntivo', 'PreteritoImperfectoSe');
    }
    setSubjuntivoFuturoImperfecto() {
        this.setTable('Subjuntivo', 'FuturoImperfecto');
    }
    setCompuestos() {
        exports.INDICATIVO_COMP_KEYS.forEach(time => this.table.Indicativo[time] =
            this.auxHaber.Indicativo[time].map((aux, index) => `${this.reflexive ? this.reflexPronouns[index] : ''} ${aux} ${this.participioCompuesto}`.trim()));
        exports.SUBJUNTIVO_COMP_KEYS.forEach(time => this.table.Subjuntivo[time] =
            this.auxHaber.Subjuntivo[time].map((aux, index) => `${this.reflexive ? this.reflexPronouns[index] : ''} ${aux} ${this.participioCompuesto}`.trim()));
    }
    setImperativoAfirmativo() {
        if (NO_IMPERATIVO_AFIRMATIVO.includes(this.defectiveAttributes)) {
            return;
        }
        if (!this.reflexive) {
            if (this.region !== 'formal') {
                this.table.Imperativo.Afirmativo[1] = this.table.Indicativo.Presente[1].replace(/s$/, '');
            }
            else {
                this.table.Imperativo.Afirmativo[1] = this.table.Subjuntivo.Presente[1];
            }
        }
        else {
            switch (this.region) {
                case 'formal':
                    this.table.Imperativo.Afirmativo[1] =
                        stringutils_1.esdrujula(this.table.Subjuntivo.Presente[1].replace(/^(.*) (.*)$/, '$2$1'));
                    break;
                case 'voseo':
                    this.table.Imperativo.Afirmativo[1] =
                        stringutils_1.clearAccents(this.table.Indicativo.Presente[1].replace(/^(.*) (.*)s$/, '$2$1'));
                    break;
                default:
                    this.table.Imperativo.Afirmativo[1] =
                        stringutils_1.esdrujula(this.table.Indicativo.Presente[1].replace(/^(.*) (.*)s$/, '$2$1'));
                    break;
            }
        }
        if (!this.reflexive) {
            this.table.Imperativo.Afirmativo[3] = this.table.Subjuntivo.Presente[3];
        }
        else {
            this.table.Imperativo.Afirmativo[3] =
                stringutils_1.esdrujula(this.table.Subjuntivo.Presente[3].replace(/^(.*) (.*)s$/, '$2$1'));
        }
        if (this.region === 'castellano') {
            if (!this.reflexive) {
                this.table.Imperativo.Afirmativo[4] =
                    `${this.verb.replace(/r$/, 'd')}`;
            }
            else {
                this.table.Imperativo.Afirmativo[4] =
                    `${stringutils_1.strongify(stringutils_1.clearAccents(this.verb.replace(/rse$/, '')), 1)}os`;
            }
        }
        else {
            if (!this.reflexive) {
                this.table.Imperativo.Afirmativo[4] = this.table.Subjuntivo.Presente[4];
            }
            else {
                this.table.Imperativo.Afirmativo[4] =
                    stringutils_1.esdrujula(this.table.Subjuntivo.Presente[4].replace(/^(.*) (.*)$/, '$2$1'));
            }
        }
    }
    setImperativoAfirmativoMono(regex, subP, subNP) {
        if (this.region === 'castellano' || this.region === 'canarias') {
            this.table.Imperativo.Afirmativo[1] =
                this.table.Imperativo.Afirmativo[1].replace(regex, (match, p1) => {
                    if (/^$/.test(p1) || this.reflexive)
                        return `${p1}${subP}`;
                    return `${p1}${subNP}`;
                });
        }
    }
    setImperativoNegativo() {
        if (NO_IMPERATIVO_NEGATIVO.includes(this.defectiveAttributes)) {
            return;
        }
        [1, 3, 4].forEach(index => this.table.Imperativo.Negativo[index] =
            `no ${this.table.Subjuntivo.Presente[index]}`);
    }
    applyDefectiveAttributes() {
        switch (this.defectiveAttributes) {
            case 'imorfo':
                if (/^[^ií]/.test(this.desinences.Impersonal.Gerundio)) {
                    this.table.Impersonal.Gerundio = '-';
                }
                Object.keys(this.desinences.Indicativo).forEach(time => {
                    this.desinences.Indicativo[time].forEach((d, i) => {
                        if (/^[^ií]/.test(d)) {
                            this.table.Indicativo[time][i] = '-';
                        }
                    });
                });
                Object.keys(this.desinences.Subjuntivo).forEach(time => {
                    this.desinences.Subjuntivo[time].forEach((d, i) => {
                        if (/^[^ií]/.test(d)) {
                            this.table.Subjuntivo[time][i] = '-';
                        }
                    });
                });
                [1, 3, 4].forEach(index => {
                    const last = this.table.Imperativo.Afirmativo[index].split(' ').pop();
                    if (last && /^[^ií]/.test(last[this.stem.length])) {
                        this.table.Imperativo.Afirmativo[index] = '-';
                    }
                    this.table.Imperativo.Negativo[index] = '-';
                });
                break;
            case 'eimorfo':
                Object.keys(this.desinences.Indicativo).forEach(time => {
                    this.desinences.Indicativo[time].forEach((d, i) => {
                        if (/^[^iíeé]/.test(d)) {
                            this.table.Indicativo[time][i] = '-';
                        }
                    });
                });
                Object.keys(this.desinences.Subjuntivo).forEach(time => {
                    this.desinences.Subjuntivo[time].forEach((d, i) => {
                        if (/^[^iíeé]/.test(d)) {
                            this.table.Subjuntivo[time][i] = '-';
                        }
                    });
                });
                [1, 3, 4].forEach(index => {
                    const last = this.table.Imperativo.Afirmativo[index].split(' ').pop();
                    if (last && /^[^iíeé]/.test(last[this.stem.length])) {
                        this.table.Imperativo.Afirmativo[index] = '-';
                    }
                    this.table.Imperativo.Negativo[index] = '-';
                });
                this.table.Indicativo.PreteritoPerfecto[0] = '-';
                this.table.Subjuntivo.PreteritoPerfecto = Array.from(DASH6);
                break;
            case 'imper':
                Object.keys(this.table.Indicativo).forEach(time => {
                    [0, 1, 3, 4, 5].forEach(index => this.table.Indicativo[time][index] = '-');
                    this.table.Indicativo[time][2] =
                        this.table.Indicativo[time][2].replace(/^se /, '');
                });
                Object.keys(this.table.Subjuntivo).forEach(time => {
                    [0, 1, 3, 4, 5].forEach(index => this.table.Subjuntivo[time][index] = '-');
                    this.table.Subjuntivo[time][2] =
                        this.table.Subjuntivo[time][2].replace(/^se /, '');
                });
                break;
            case 'tercio':
                ['Gerundio', 'Participio'].forEach(v => this.table.Impersonal[v] = '-');
                exports.INDICATIVO_SIMPLE_KEYS.forEach(time => [0, 1, 3, 4].forEach(i => this.table.Indicativo[time][i] = '-'));
                exports.SUBJUNTIVO_SIMPLE_KEYS.forEach(time => [0, 1, 3, 4].forEach(i => this.table.Subjuntivo[time][i] = '-'));
                exports.INDICATIVO_COMP_KEYS.forEach(time => this.table.Indicativo[time] = Array.from(DASH6));
                exports.SUBJUNTIVO_COMP_KEYS.forEach(time => this.table.Subjuntivo[time] = Array.from(DASH6));
                break;
            case 'terciop':
                Object.keys(this.table.Indicativo).forEach(time => {
                    [0, 1, 3, 4].forEach(index => this.table.Indicativo[time][index] = '-');
                    [2, 5].forEach(index => this.table.Indicativo[time][index] =
                        this.table.Indicativo[time][index].replace(/^se /, ''));
                });
                Object.keys(this.table.Subjuntivo).forEach(time => {
                    [0, 1, 3, 4].forEach(index => this.table.Subjuntivo[time][index] = '-');
                    [2, 5].forEach(index => this.table.Subjuntivo[time][index] =
                        this.table.Subjuntivo[time][index].replace(/^se /, ''));
                });
                break;
            case 'bimorfop':
                this.table.Impersonal.Gerundio = '-';
                Object.keys(this.table.Indicativo).forEach(time => this.table.Indicativo[time] = Array.from(DASH6));
                Object.keys(this.table.Subjuntivo).forEach(time => this.table.Subjuntivo[time] = Array.from(DASH6));
                Object.keys(this.table.Imperativo).forEach(time => this.table.Imperativo[time] = Array.from(DASH6));
                break;
            case 'bimorfog':
                this.table.Impersonal.Participio = '-';
                Object.keys(this.table.Indicativo).forEach(time => this.table.Indicativo[time] = Array.from(DASH6));
                Object.keys(this.table.Subjuntivo).forEach(time => this.table.Subjuntivo[time] = Array.from(DASH6));
                Object.keys(this.table.Imperativo).forEach(time => this.table.Imperativo[time] = Array.from(DASH6));
                break;
            case 'trimorfo':
                ['Gerundio', 'Participio'].forEach(v => this.table.Impersonal[v] = '-');
                Object.keys(this.table.Indicativo).forEach(time => this.table.Indicativo[time] = Array.from(DASH6));
                Object.keys(this.table.Subjuntivo).forEach(time => this.table.Subjuntivo[time] = Array.from(DASH6));
                Object.keys(this.table.Imperativo).forEach(mode => [2, 3].forEach(index => this.table.Imperativo[mode][index] = '-'));
                break;
            case 'omorfo':
                ['PreteritoIndefinido',
                    'FuturoImperfecto',
                    'CondicionalSimple',
                    'PreteritoAnterior',
                    'FuturoPerfecto',
                    'CondicionalCompuesto'].forEach(mode => this.table.Indicativo[mode] = Array.from(DASH6));
                ['FuturoImperfecto', 'FuturoPerfecto'].forEach(time => this.table.Subjuntivo[time] = Array.from(DASH6));
                this.table.Imperativo.Negativo[3] = '-';
                break;
            case 'ogmorfo':
                ['Infinitivo', 'Gerundio', 'Participio'].forEach(v => this.table.Impersonal[v] = '-');
                ['Presente',
                    'PreteritoImperfecto',
                    'FuturoImperfecto',
                    'CondicionalSimple',
                    ...exports.INDICATIVO_COMP_KEYS].forEach(mode => this.table.Indicativo[mode] = Array.from(DASH6));
                ['Presente',
                    'FuturoImperfecto',
                    ...exports.SUBJUNTIVO_COMP_KEYS].forEach(mode => this.table.Subjuntivo[mode] = Array.from(DASH6));
                break;
            case 'osmorfo':
                this.table.Impersonal.Participio = '-';
                ['PreteritoIndefinido',
                    'FuturoImperfecto',
                    'CondicionalSimple',
                    ...exports.INDICATIVO_COMP_KEYS].forEach(mode => this.table.Indicativo[mode] = Array.from(DASH6));
                ['FuturoImperfecto', ...exports.SUBJUNTIVO_COMP_KEYS].forEach(mode => this.table.Subjuntivo[mode] = Array.from(DASH6));
                this.table.Imperativo.Negativo[3] = '-';
                break;
        }
    }
    setIndicativoPresentePattern125(dot, star) {
        switch (this.region) {
            case 'castellano':
                this.setTable('Indicativo', 'Presente', [dot, star, star, this.stem, this.stem, star]);
                break;
            case 'voseo':
                this.setTable('Indicativo', 'Presente', [dot, this.stem, star, this.stem, star, star]);
                break;
            case 'canarias':
            case 'formal':
                this.setTable('Indicativo', 'Presente', [dot, star, star, this.stem, star, star]);
                break;
        }
    }
    setSubjuntivoPresentePattern0125(dot, star = this.stem) {
        switch (this.region) {
            case 'castellano':
                this.setTable('Subjuntivo', 'Presente', [dot, dot, dot, star, star, dot]);
                break;
            case 'voseo':
            case 'canarias':
            case 'formal':
                this.setTable('Subjuntivo', 'Presente', [dot, dot, dot, star, dot, dot]);
                break;
        }
    }
    setIndicativoPreteritoIndefinidoPattern0(dot) {
        this.setTable('Indicativo', 'PreteritoIndefinido', [dot, ...Array.from('12345').map(() => this.stem)]);
    }
    setIndicativoPreteritoIndefinidoPattern25(dot) {
        switch (this.region) {
            case 'castellano':
                this.setTable('Indicativo', 'PreteritoIndefinido', [this.stem, this.stem, dot, this.stem, this.stem, dot]);
                break;
            case 'voseo':
            case 'canarias':
                this.setTable('Indicativo', 'PreteritoIndefinido', [this.stem, this.stem, dot, this.stem, dot, dot]);
                break;
            case 'formal':
                this.setTable('Indicativo', 'PreteritoIndefinido', [this.stem, dot, dot, this.stem, dot, dot]);
                break;
        }
    }
}
exports.BaseModel = BaseModel;

},
"stringutils":function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.insertTags = exports.tagDiffs = exports.clearAccents = exports.clearLastAccent = exports.strongify = exports.esdrujula = exports.syllabify = void 0;
const diff = require("fast-diff");
const Plain = ['a', 'e', 'i', 'o', 'u', 'ü'];
const Accented = ['á', 'é', 'í', 'ó', 'ú'];
const Vovels = [...Plain, ...Accented];
const Strong = ['a', 'e', 'o', 'á', 'é', 'í', 'ó', 'ú'];
const Unbreakable = ['bl', 'cl', 'fl', 'gl', 'kl', 'll', 'pl', 'tl', 'br', 'cr', 'dr', 'fr', 'gr', 'kr', 'pr', 'rr', 'tr', 'ch'];
function syllabify(phrase) {
    if (!phrase) {
        return [''];
    }
    if (phrase.length < 2) {
        return [phrase];
    }
    let current = 0;
    const result = [];
    while (phrase.length > (current + 1)) {
        result.push(phrase[current]);
        if (Vovels.includes(phrase[current])) {
            if (Strong.includes(phrase[current]) && Strong.includes(phrase[current + 1])) {
                result.push('-');
            }
            if (!Vovels.includes(phrase[current + 1])) {
                if ((current + 2) < phrase.length) {
                    if (Unbreakable.includes(`${phrase[current + 1]}${phrase[current + 2]}`) ||
                        Vovels.includes(phrase[current + 2])) {
                        result.push('-');
                    }
                }
            }
        }
        else {
            if (!(Vovels.includes(phrase[current + 1]) ||
                Unbreakable.includes(`${phrase[current]}${phrase[current + 1]}`))) {
                result.push('-');
            }
        }
        ++current;
    }
    result.push(phrase[current]);
    return result.join('').split('-');
}
exports.syllabify = syllabify;
function esdrujula(phrase) {
    if (!phrase)
        return phrase;
    const expressions = phrase.split(' ');
    const last = expressions.pop();
    if (/[áéíóú]/.test(last)) {
        return phrase;
    }
    const list = syllabify(last);
    if (list.length < 3) {
        return phrase;
    }
    const syllable = list[list.length - 3];
    if (/[aeo]/.test(syllable)) {
        list[list.length - 3] = syllable.replace(/([aeo])/, (match, p1) => {
            return Accented[Plain.indexOf(p1)];
        });
    }
    else {
        list[list.length - 3] = syllable.replace(/(.*)([ui])/, (match, p1, p2) => {
            return `${p1}${Accented[Plain.indexOf(p2)]}`;
        });
    }
    expressions.push(list.join(''));
    return expressions.join(' ');
}
exports.esdrujula = esdrujula;
function strongify(phrase, nth) {
    if (nth < 1 || undefined === phrase || '' === phrase) {
        return phrase;
    }
    const syllables = syllabify(phrase);
    const index = syllables.length - nth;
    if (index < 0) {
        return phrase;
    }
    if (/[aeoáéíóú]/.test(syllables[index])) {
        return phrase;
    }
    syllables[index] = syllables[index].replace(/(.*)([ui])(.*)/, (match, p1, p2, p3) => {
        return `${p1}${Accented[Plain.indexOf(p2)]}${p3}`;
    });
    return syllables.join('');
}
exports.strongify = strongify;
function clearLastAccent(word) {
    if (!word)
        return '';
    return word.replace(/(.*)([áéíóú])/, (match, p1, p2) => {
        return `${p1}${Plain[Accented.indexOf(p2)]}`;
    });
}
exports.clearLastAccent = clearLastAccent;
function clearAccents(word) {
    if (!word)
        return '';
    return word.replace(/([áéíóú])/g, (match, p1) => {
        return Plain[Accented.indexOf(p1)];
    });
}
exports.clearAccents = clearAccents;
function tagDiffs(simulated, conjugated, tags, mode) {
    if (conjugated === '-' || mode === false) {
        return conjugated;
    }
    const conjugatedBase = conjugated.split(' ');
    const conjugatedWord = conjugatedBase.pop();
    const simulatedWord = simulated.split(' ').pop();
    if (mode === true) {
        if (simulatedWord !== conjugatedWord) {
            conjugatedBase.push(`${tags.start}${conjugatedWord}${tags.end}`);
        }
        else {
            conjugatedBase.push(conjugatedWord);
        }
        return conjugatedBase.join(' ');
    }
    const result = [];
    const chunks = diff(simulatedWord, conjugatedWord);
    chunks.forEach((chunk, index) => {
        switch (chunk[0]) {
            case diff.EQUAL:
                result.push(chunk[1]);
                break;
            case diff.INSERT:
                result.push(`${tags.start}${chunk[1]}${tags.end}`);
                break;
            case diff.DELETE:
                if (tags.del &&
                    (index === chunks.length - 1 || chunks[index + 1][0] === diff.EQUAL)) {
                    result.push(`${tags.start}${tags.del}${tags.end}`);
                }
                break;
        }
    });
    conjugatedBase.push(result.join(''));
    return conjugatedBase.join(' ');
}
exports.tagDiffs = tagDiffs;
function insertTags(simulated, conjugated, tags, mode) {
    Object.keys(conjugated).forEach(key => {
        const modeKey = key;
        Object.keys(conjugated[modeKey]).forEach(subKey => {
            switch (modeKey) {
                case 'Impersonal':
                    if (subKey === 'Gerundio') {
                        conjugated[modeKey][subKey] =
                            tagDiffs(simulated[modeKey][subKey], conjugated[modeKey][subKey], tags, mode);
                    }
                    else if (subKey === 'Participio') {
                        const parts = conjugated[modeKey][subKey].split('/');
                        if (parts.length > 1) {
                            conjugated[modeKey][subKey] =
                                [tagDiffs(simulated[modeKey][subKey], parts[0], tags, mode),
                                    tagDiffs(simulated[modeKey][subKey], parts[1], tags, mode)
                                ].join('/');
                        }
                        else {
                            conjugated[modeKey][subKey] =
                                tagDiffs(simulated[modeKey][subKey], conjugated[modeKey][subKey], tags, mode);
                        }
                    }
                    break;
                case 'Indicativo':
                    conjugated[modeKey][subKey] =
                        conjugated[modeKey][subKey].map((line, index) => {
                            return tagDiffs(simulated[modeKey][subKey][index], line, tags, mode);
                        });
                    break;
                case 'Subjuntivo':
                    conjugated[modeKey][subKey] =
                        conjugated[modeKey][subKey].map((line, index) => {
                            return tagDiffs(simulated[modeKey][subKey][index], line, tags, mode);
                        });
                    break;
                case 'Imperativo':
                    conjugated[modeKey][subKey] =
                        conjugated[modeKey][subKey].map((line, index) => {
                            return tagDiffs(simulated[modeKey][subKey][index], line, tags, mode);
                        });
                    break;
            }
        });
    });
}
exports.insertTags = insertTags;

},
"fast-diff":function(module,exports,require){
/**
 * This library modifies the diff-patch-match library by Neil Fraser
 * by removing the patch and match functionality and certain advanced
 * options in the diff function. The original license is as follows:
 *
 * ===
 *
 * Diff Match and Patch
 *
 * Copyright 2006 Google Inc.
 * http://code.google.com/p/google-diff-match-patch/
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

/**
 * The data structure representing a diff is an array of tuples:
 * [[DIFF_DELETE, 'Hello'], [DIFF_INSERT, 'Goodbye'], [DIFF_EQUAL, ' world.']]
 * which means: delete 'Hello', add 'Goodbye' and keep ' world.'
 */
var DIFF_DELETE = -1;
var DIFF_INSERT = 1;
var DIFF_EQUAL = 0;

/**
 * Find the differences between two texts.  Simplifies the problem by stripping
 * any common prefix or suffix off the texts before diffing.
 * @param {string} text1 Old string to be diffed.
 * @param {string} text2 New string to be diffed.
 * @param {Int|Object} [cursor_pos] Edit position in text1 or object with more info
 * @param {boolean} [cleanup] Apply semantic cleanup before returning.
 * @return {Array} Array of diff tuples.
 */
function diff_main(text1, text2, cursor_pos, cleanup, _fix_unicode) {
  // Check for equality
  if (text1 === text2) {
    if (text1) {
      return [[DIFF_EQUAL, text1]];
    }
    return [];
  }

  if (cursor_pos != null) {
    var editdiff = find_cursor_edit_diff(text1, text2, cursor_pos);
    if (editdiff) {
      return editdiff;
    }
  }

  // Trim off common prefix (speedup).
  var commonlength = diff_commonPrefix(text1, text2);
  var commonprefix = text1.substring(0, commonlength);
  text1 = text1.substring(commonlength);
  text2 = text2.substring(commonlength);

  // Trim off common suffix (speedup).
  commonlength = diff_commonSuffix(text1, text2);
  var commonsuffix = text1.substring(text1.length - commonlength);
  text1 = text1.substring(0, text1.length - commonlength);
  text2 = text2.substring(0, text2.length - commonlength);

  // Compute the diff on the middle block.
  var diffs = diff_compute_(text1, text2);

  // Restore the prefix and suffix.
  if (commonprefix) {
    diffs.unshift([DIFF_EQUAL, commonprefix]);
  }
  if (commonsuffix) {
    diffs.push([DIFF_EQUAL, commonsuffix]);
  }
  diff_cleanupMerge(diffs, _fix_unicode);
  if (cleanup) {
    diff_cleanupSemantic(diffs);
  }
  return diffs;
}

/**
 * Find the differences between two texts.  Assumes that the texts do not
 * have any common prefix or suffix.
 * @param {string} text1 Old string to be diffed.
 * @param {string} text2 New string to be diffed.
 * @return {Array} Array of diff tuples.
 */
function diff_compute_(text1, text2) {
  var diffs;

  if (!text1) {
    // Just add some text (speedup).
    return [[DIFF_INSERT, text2]];
  }

  if (!text2) {
    // Just delete some text (speedup).
    return [[DIFF_DELETE, text1]];
  }

  var longtext = text1.length > text2.length ? text1 : text2;
  var shorttext = text1.length > text2.length ? text2 : text1;
  var i = longtext.indexOf(shorttext);
  if (i !== -1) {
    // Shorter text is inside the longer text (speedup).
    diffs = [
      [DIFF_INSERT, longtext.substring(0, i)],
      [DIFF_EQUAL, shorttext],
      [DIFF_INSERT, longtext.substring(i + shorttext.length)],
    ];
    // Swap insertions for deletions if diff is reversed.
    if (text1.length > text2.length) {
      diffs[0][0] = diffs[2][0] = DIFF_DELETE;
    }
    return diffs;
  }

  if (shorttext.length === 1) {
    // Single character string.
    // After the previous speedup, the character can't be an equality.
    return [
      [DIFF_DELETE, text1],
      [DIFF_INSERT, text2],
    ];
  }

  // Check to see if the problem can be split in two.
  var hm = diff_halfMatch_(text1, text2);
  if (hm) {
    // A half-match was found, sort out the return data.
    var text1_a = hm[0];
    var text1_b = hm[1];
    var text2_a = hm[2];
    var text2_b = hm[3];
    var mid_common = hm[4];
    // Send both pairs off for separate processing.
    var diffs_a = diff_main(text1_a, text2_a);
    var diffs_b = diff_main(text1_b, text2_b);
    // Merge the results.
    return diffs_a.concat([[DIFF_EQUAL, mid_common]], diffs_b);
  }

  return diff_bisect_(text1, text2);
}

/**
 * Find the 'middle snake' of a diff, split the problem in two
 * and return the recursively constructed diff.
 * See Myers 1986 paper: An O(ND) Difference Algorithm and Its Variations.
 * @param {string} text1 Old string to be diffed.
 * @param {string} text2 New string to be diffed.
 * @return {Array} Array of diff tuples.
 * @private
 */
function diff_bisect_(text1, text2) {
  // Cache the text lengths to prevent multiple calls.
  var text1_length = text1.length;
  var text2_length = text2.length;
  var max_d = Math.ceil((text1_length + text2_length) / 2);
  var v_offset = max_d;
  var v_length = 2 * max_d;
  var v1 = new Array(v_length);
  var v2 = new Array(v_length);
  // Setting all elements to -1 is faster in Chrome & Firefox than mixing
  // integers and undefined.
  for (var x = 0; x < v_length; x++) {
    v1[x] = -1;
    v2[x] = -1;
  }
  v1[v_offset + 1] = 0;
  v2[v_offset + 1] = 0;
  var delta = text1_length - text2_length;
  // If the total number of characters is odd, then the front path will collide
  // with the reverse path.
  var front = delta % 2 !== 0;
  // Offsets for start and end of k loop.
  // Prevents mapping of space beyond the grid.
  var k1start = 0;
  var k1end = 0;
  var k2start = 0;
  var k2end = 0;
  for (var d = 0; d < max_d; d++) {
    // Walk the front path one step.
    for (var k1 = -d + k1start; k1 <= d - k1end; k1 += 2) {
      var k1_offset = v_offset + k1;
      var x1;
      if (k1 === -d || (k1 !== d && v1[k1_offset - 1] < v1[k1_offset + 1])) {
        x1 = v1[k1_offset + 1];
      } else {
        x1 = v1[k1_offset - 1] + 1;
      }
      var y1 = x1 - k1;
      while (
        x1 < text1_length &&
        y1 < text2_length &&
        text1.charAt(x1) === text2.charAt(y1)
      ) {
        x1++;
        y1++;
      }
      v1[k1_offset] = x1;
      if (x1 > text1_length) {
        // Ran off the right of the graph.
        k1end += 2;
      } else if (y1 > text2_length) {
        // Ran off the bottom of the graph.
        k1start += 2;
      } else if (front) {
        var k2_offset = v_offset + delta - k1;
        if (k2_offset >= 0 && k2_offset < v_length && v2[k2_offset] !== -1) {
          // Mirror x2 onto top-left coordinate system.
          var x2 = text1_length - v2[k2_offset];
          if (x1 >= x2) {
            // Overlap detected.
            return diff_bisectSplit_(text1, text2, x1, y1);
          }
        }
      }
    }

    // Walk the reverse path one step.
    for (var k2 = -d + k2start; k2 <= d - k2end; k2 += 2) {
      var k2_offset = v_offset + k2;
      var x2;
      if (k2 === -d || (k2 !== d && v2[k2_offset - 1] < v2[k2_offset + 1])) {
        x2 = v2[k2_offset + 1];
      } else {
        x2 = v2[k2_offset - 1] + 1;
      }
      var y2 = x2 - k2;
      while (
        x2 < text1_length &&
        y2 < text2_length &&
        text1.charAt(text1_length - x2 - 1) ===
          text2.charAt(text2_length - y2 - 1)
      ) {
        x2++;
        y2++;
      }
      v2[k2_offset] = x2;
      if (x2 > text1_length) {
        // Ran off the left of the graph.
        k2end += 2;
      } else if (y2 > text2_length) {
        // Ran off the top of the graph.
        k2start += 2;
      } else if (!front) {
        var k1_offset = v_offset + delta - k2;
        if (k1_offset >= 0 && k1_offset < v_length && v1[k1_offset] !== -1) {
          var x1 = v1[k1_offset];
          var y1 = v_offset + x1 - k1_offset;
          // Mirror x2 onto top-left coordinate system.
          x2 = text1_length - x2;
          if (x1 >= x2) {
            // Overlap detected.
            return diff_bisectSplit_(text1, text2, x1, y1);
          }
        }
      }
    }
  }
  // Diff took too long and hit the deadline or
  // number of diffs equals number of characters, no commonality at all.
  return [
    [DIFF_DELETE, text1],
    [DIFF_INSERT, text2],
  ];
}

/**
 * Given the location of the 'middle snake', split the diff in two parts
 * and recurse.
 * @param {string} text1 Old string to be diffed.
 * @param {string} text2 New string to be diffed.
 * @param {number} x Index of split point in text1.
 * @param {number} y Index of split point in text2.
 * @return {Array} Array of diff tuples.
 */
function diff_bisectSplit_(text1, text2, x, y) {
  var text1a = text1.substring(0, x);
  var text2a = text2.substring(0, y);
  var text1b = text1.substring(x);
  var text2b = text2.substring(y);

  // Compute both diffs serially.
  var diffs = diff_main(text1a, text2a);
  var diffsb = diff_main(text1b, text2b);

  return diffs.concat(diffsb);
}

/**
 * Determine the common prefix of two strings.
 * @param {string} text1 First string.
 * @param {string} text2 Second string.
 * @return {number} The number of characters common to the start of each
 *     string.
 */
function diff_commonPrefix(text1, text2) {
  // Quick check for common null cases.
  if (!text1 || !text2 || text1.charAt(0) !== text2.charAt(0)) {
    return 0;
  }
  // Binary search.
  // Performance analysis: http://neil.fraser.name/news/2007/10/09/
  var pointermin = 0;
  var pointermax = Math.min(text1.length, text2.length);
  var pointermid = pointermax;
  var pointerstart = 0;
  while (pointermin < pointermid) {
    if (
      text1.substring(pointerstart, pointermid) ==
      text2.substring(pointerstart, pointermid)
    ) {
      pointermin = pointermid;
      pointerstart = pointermin;
    } else {
      pointermax = pointermid;
    }
    pointermid = Math.floor((pointermax - pointermin) / 2 + pointermin);
  }

  if (is_surrogate_pair_start(text1.charCodeAt(pointermid - 1))) {
    pointermid--;
  }

  return pointermid;
}

/**
 * Determine if the suffix of one string is the prefix of another.
 * @param {string} text1 First string.
 * @param {string} text2 Second string.
 * @return {number} The number of characters common to the end of the first
 *     string and the start of the second string.
 * @private
 */
function diff_commonOverlap_(text1, text2) {
  // Cache the text lengths to prevent multiple calls.
  var text1_length = text1.length;
  var text2_length = text2.length;
  // Eliminate the null case.
  if (text1_length == 0 || text2_length == 0) {
    return 0;
  }
  // Truncate the longer string.
  if (text1_length > text2_length) {
    text1 = text1.substring(text1_length - text2_length);
  } else if (text1_length < text2_length) {
    text2 = text2.substring(0, text1_length);
  }
  var text_length = Math.min(text1_length, text2_length);
  // Quick check for the worst case.
  if (text1 == text2) {
    return text_length;
  }

  // Start by looking for a single character match
  // and increase length until no match is found.
  // Performance analysis: http://neil.fraser.name/news/2010/11/04/
  var best = 0;
  var length = 1;
  while (true) {
    var pattern = text1.substring(text_length - length);
    var found = text2.indexOf(pattern);
    if (found == -1) {
      return best;
    }
    length += found;
    if (
      found == 0 ||
      text1.substring(text_length - length) == text2.substring(0, length)
    ) {
      best = length;
      length++;
    }
  }
}

/**
 * Determine the common suffix of two strings.
 * @param {string} text1 First string.
 * @param {string} text2 Second string.
 * @return {number} The number of characters common to the end of each string.
 */
function diff_commonSuffix(text1, text2) {
  // Quick check for common null cases.
  if (!text1 || !text2 || text1.slice(-1) !== text2.slice(-1)) {
    return 0;
  }
  // Binary search.
  // Performance analysis: http://neil.fraser.name/news/2007/10/09/
  var pointermin = 0;
  var pointermax = Math.min(text1.length, text2.length);
  var pointermid = pointermax;
  var pointerend = 0;
  while (pointermin < pointermid) {
    if (
      text1.substring(text1.length - pointermid, text1.length - pointerend) ==
      text2.substring(text2.length - pointermid, text2.length - pointerend)
    ) {
      pointermin = pointermid;
      pointerend = pointermin;
    } else {
      pointermax = pointermid;
    }
    pointermid = Math.floor((pointermax - pointermin) / 2 + pointermin);
  }

  if (is_surrogate_pair_end(text1.charCodeAt(text1.length - pointermid))) {
    pointermid--;
  }

  return pointermid;
}

/**
 * Do the two texts share a substring which is at least half the length of the
 * longer text?
 * This speedup can produce non-minimal diffs.
 * @param {string} text1 First string.
 * @param {string} text2 Second string.
 * @return {Array.<string>} Five element Array, containing the prefix of
 *     text1, the suffix of text1, the prefix of text2, the suffix of
 *     text2 and the common middle.  Or null if there was no match.
 */
function diff_halfMatch_(text1, text2) {
  var longtext = text1.length > text2.length ? text1 : text2;
  var shorttext = text1.length > text2.length ? text2 : text1;
  if (longtext.length < 4 || shorttext.length * 2 < longtext.length) {
    return null; // Pointless.
  }

  /**
   * Does a substring of shorttext exist within longtext such that the substring
   * is at least half the length of longtext?
   * Closure, but does not reference any external variables.
   * @param {string} longtext Longer string.
   * @param {string} shorttext Shorter string.
   * @param {number} i Start index of quarter length substring within longtext.
   * @return {Array.<string>} Five element Array, containing the prefix of
   *     longtext, the suffix of longtext, the prefix of shorttext, the suffix
   *     of shorttext and the common middle.  Or null if there was no match.
   * @private
   */
  function diff_halfMatchI_(longtext, shorttext, i) {
    // Start with a 1/4 length substring at position i as a seed.
    var seed = longtext.substring(i, i + Math.floor(longtext.length / 4));
    var j = -1;
    var best_common = "";
    var best_longtext_a, best_longtext_b, best_shorttext_a, best_shorttext_b;
    while ((j = shorttext.indexOf(seed, j + 1)) !== -1) {
      var prefixLength = diff_commonPrefix(
        longtext.substring(i),
        shorttext.substring(j)
      );
      var suffixLength = diff_commonSuffix(
        longtext.substring(0, i),
        shorttext.substring(0, j)
      );
      if (best_common.length < suffixLength + prefixLength) {
        best_common =
          shorttext.substring(j - suffixLength, j) +
          shorttext.substring(j, j + prefixLength);
        best_longtext_a = longtext.substring(0, i - suffixLength);
        best_longtext_b = longtext.substring(i + prefixLength);
        best_shorttext_a = shorttext.substring(0, j - suffixLength);
        best_shorttext_b = shorttext.substring(j + prefixLength);
      }
    }
    if (best_common.length * 2 >= longtext.length) {
      return [
        best_longtext_a,
        best_longtext_b,
        best_shorttext_a,
        best_shorttext_b,
        best_common,
      ];
    } else {
      return null;
    }
  }

  // First check if the second quarter is the seed for a half-match.
  var hm1 = diff_halfMatchI_(
    longtext,
    shorttext,
    Math.ceil(longtext.length / 4)
  );
  // Check again based on the third quarter.
  var hm2 = diff_halfMatchI_(
    longtext,
    shorttext,
    Math.ceil(longtext.length / 2)
  );
  var hm;
  if (!hm1 && !hm2) {
    return null;
  } else if (!hm2) {
    hm = hm1;
  } else if (!hm1) {
    hm = hm2;
  } else {
    // Both matched.  Select the longest.
    hm = hm1[4].length > hm2[4].length ? hm1 : hm2;
  }

  // A half-match was found, sort out the return data.
  var text1_a, text1_b, text2_a, text2_b;
  if (text1.length > text2.length) {
    text1_a = hm[0];
    text1_b = hm[1];
    text2_a = hm[2];
    text2_b = hm[3];
  } else {
    text2_a = hm[0];
    text2_b = hm[1];
    text1_a = hm[2];
    text1_b = hm[3];
  }
  var mid_common = hm[4];
  return [text1_a, text1_b, text2_a, text2_b, mid_common];
}

/**
 * Reduce the number of edits by eliminating semantically trivial equalities.
 * @param {!Array.<!diff_match_patch.Diff>} diffs Array of diff tuples.
 */
function diff_cleanupSemantic(diffs) {
  var changes = false;
  var equalities = []; // Stack of indices where equalities are found.
  var equalitiesLength = 0; // Keeping our own length var is faster in JS.
  /** @type {?string} */
  var lastequality = null;
  // Always equal to diffs[equalities[equalitiesLength - 1]][1]
  var pointer = 0; // Index of current position.
  // Number of characters that changed prior to the equality.
  var length_insertions1 = 0;
  var length_deletions1 = 0;
  // Number of characters that changed after the equality.
  var length_insertions2 = 0;
  var length_deletions2 = 0;
  while (pointer < diffs.length) {
    if (diffs[pointer][0] == DIFF_EQUAL) {
      // Equality found.
      equalities[equalitiesLength++] = pointer;
      length_insertions1 = length_insertions2;
      length_deletions1 = length_deletions2;
      length_insertions2 = 0;
      length_deletions2 = 0;
      lastequality = diffs[pointer][1];
    } else {
      // An insertion or deletion.
      if (diffs[pointer][0] == DIFF_INSERT) {
        length_insertions2 += diffs[pointer][1].length;
      } else {
        length_deletions2 += diffs[pointer][1].length;
      }
      // Eliminate an equality that is smaller or equal to the edits on both
      // sides of it.
      if (
        lastequality &&
        lastequality.length <=
          Math.max(length_insertions1, length_deletions1) &&
        lastequality.length <= Math.max(length_insertions2, length_deletions2)
      ) {
        // Duplicate record.
        diffs.splice(equalities[equalitiesLength - 1], 0, [
          DIFF_DELETE,
          lastequality,
        ]);
        // Change second copy to insert.
        diffs[equalities[equalitiesLength - 1] + 1][0] = DIFF_INSERT;
        // Throw away the equality we just deleted.
        equalitiesLength--;
        // Throw away the previous equality (it needs to be reevaluated).
        equalitiesLength--;
        pointer = equalitiesLength > 0 ? equalities[equalitiesLength - 1] : -1;
        length_insertions1 = 0; // Reset the counters.
        length_deletions1 = 0;
        length_insertions2 = 0;
        length_deletions2 = 0;
        lastequality = null;
        changes = true;
      }
    }
    pointer++;
  }

  // Normalize the diff.
  if (changes) {
    diff_cleanupMerge(diffs);
  }
  diff_cleanupSemanticLossless(diffs);

  // Find any overlaps between deletions and insertions.
  // e.g: <del>abcxxx</del><ins>xxxdef</ins>
  //   -> <del>abc</del>xxx<ins>def</ins>
  // e.g: <del>xxxabc</del><ins>defxxx</ins>
  //   -> <ins>def</ins>xxx<del>abc</del>
  // Only extract an overlap if it is as big as the edit ahead or behind it.
  pointer = 1;
  while (pointer < diffs.length) {
    if (
      diffs[pointer - 1][0] == DIFF_DELETE &&
      diffs[pointer][0] == DIFF_INSERT
    ) {
      var deletion = diffs[pointer - 1][1];
      var insertion = diffs[pointer][1];
      var overlap_length1 = diff_commonOverlap_(deletion, insertion);
      var overlap_length2 = diff_commonOverlap_(insertion, deletion);
      if (overlap_length1 >= overlap_length2) {
        if (
          overlap_length1 >= deletion.length / 2 ||
          overlap_length1 >= insertion.length / 2
        ) {
          // Overlap found.  Insert an equality and trim the surrounding edits.
          diffs.splice(pointer, 0, [
            DIFF_EQUAL,
            insertion.substring(0, overlap_length1),
          ]);
          diffs[pointer - 1][1] = deletion.substring(
            0,
            deletion.length - overlap_length1
          );
          diffs[pointer + 1][1] = insertion.substring(overlap_length1);
          pointer++;
        }
      } else {
        if (
          overlap_length2 >= deletion.length / 2 ||
          overlap_length2 >= insertion.length / 2
        ) {
          // Reverse overlap found.
          // Insert an equality and swap and trim the surrounding edits.
          diffs.splice(pointer, 0, [
            DIFF_EQUAL,
            deletion.substring(0, overlap_length2),
          ]);
          diffs[pointer - 1][0] = DIFF_INSERT;
          diffs[pointer - 1][1] = insertion.substring(
            0,
            insertion.length - overlap_length2
          );
          diffs[pointer + 1][0] = DIFF_DELETE;
          diffs[pointer + 1][1] = deletion.substring(overlap_length2);
          pointer++;
        }
      }
      pointer++;
    }
    pointer++;
  }
}

var nonAlphaNumericRegex_ = /[^a-zA-Z0-9]/;
var whitespaceRegex_ = /\s/;
var linebreakRegex_ = /[\r\n]/;
var blanklineEndRegex_ = /\n\r?\n$/;
var blanklineStartRegex_ = /^\r?\n\r?\n/;

/**
 * Look for single edits surrounded on both sides by equalities
 * which can be shifted sideways to align the edit to a word boundary.
 * e.g: The c<ins>at c</ins>ame. -> The <ins>cat </ins>came.
 * @param {!Array.<!diff_match_patch.Diff>} diffs Array of diff tuples.
 */
function diff_cleanupSemanticLossless(diffs) {
  /**
   * Given two strings, compute a score representing whether the internal
   * boundary falls on logical boundaries.
   * Scores range from 6 (best) to 0 (worst).
   * Closure, but does not reference any external variables.
   * @param {string} one First string.
   * @param {string} two Second string.
   * @return {number} The score.
   * @private
   */
  function diff_cleanupSemanticScore_(one, two) {
    if (!one || !two) {
      // Edges are the best.
      return 6;
    }

    // Each port of this function behaves slightly differently due to
    // subtle differences in each language's definition of things like
    // 'whitespace'.  Since this function's purpose is largely cosmetic,
    // the choice has been made to use each language's native features
    // rather than force total conformity.
    var char1 = one.charAt(one.length - 1);
    var char2 = two.charAt(0);
    var nonAlphaNumeric1 = char1.match(nonAlphaNumericRegex_);
    var nonAlphaNumeric2 = char2.match(nonAlphaNumericRegex_);
    var whitespace1 = nonAlphaNumeric1 && char1.match(whitespaceRegex_);
    var whitespace2 = nonAlphaNumeric2 && char2.match(whitespaceRegex_);
    var lineBreak1 = whitespace1 && char1.match(linebreakRegex_);
    var lineBreak2 = whitespace2 && char2.match(linebreakRegex_);
    var blankLine1 = lineBreak1 && one.match(blanklineEndRegex_);
    var blankLine2 = lineBreak2 && two.match(blanklineStartRegex_);

    if (blankLine1 || blankLine2) {
      // Five points for blank lines.
      return 5;
    } else if (lineBreak1 || lineBreak2) {
      // Four points for line breaks.
      return 4;
    } else if (nonAlphaNumeric1 && !whitespace1 && whitespace2) {
      // Three points for end of sentences.
      return 3;
    } else if (whitespace1 || whitespace2) {
      // Two points for whitespace.
      return 2;
    } else if (nonAlphaNumeric1 || nonAlphaNumeric2) {
      // One point for non-alphanumeric.
      return 1;
    }
    return 0;
  }

  var pointer = 1;
  // Intentionally ignore the first and last element (don't need checking).
  while (pointer < diffs.length - 1) {
    if (
      diffs[pointer - 1][0] == DIFF_EQUAL &&
      diffs[pointer + 1][0] == DIFF_EQUAL
    ) {
      // This is a single edit surrounded by equalities.
      var equality1 = diffs[pointer - 1][1];
      var edit = diffs[pointer][1];
      var equality2 = diffs[pointer + 1][1];

      // First, shift the edit as far left as possible.
      var commonOffset = diff_commonSuffix(equality1, edit);
      if (commonOffset) {
        var commonString = edit.substring(edit.length - commonOffset);
        equality1 = equality1.substring(0, equality1.length - commonOffset);
        edit = commonString + edit.substring(0, edit.length - commonOffset);
        equality2 = commonString + equality2;
      }

      // Second, step character by character right, looking for the best fit.
      var bestEquality1 = equality1;
      var bestEdit = edit;
      var bestEquality2 = equality2;
      var bestScore =
        diff_cleanupSemanticScore_(equality1, edit) +
        diff_cleanupSemanticScore_(edit, equality2);
      while (edit.charAt(0) === equality2.charAt(0)) {
        equality1 += edit.charAt(0);
        edit = edit.substring(1) + equality2.charAt(0);
        equality2 = equality2.substring(1);
        var score =
          diff_cleanupSemanticScore_(equality1, edit) +
          diff_cleanupSemanticScore_(edit, equality2);
        // The >= encourages trailing rather than leading whitespace on edits.
        if (score >= bestScore) {
          bestScore = score;
          bestEquality1 = equality1;
          bestEdit = edit;
          bestEquality2 = equality2;
        }
      }

      if (diffs[pointer - 1][1] != bestEquality1) {
        // We have an improvement, save it back to the diff.
        if (bestEquality1) {
          diffs[pointer - 1][1] = bestEquality1;
        } else {
          diffs.splice(pointer - 1, 1);
          pointer--;
        }
        diffs[pointer][1] = bestEdit;
        if (bestEquality2) {
          diffs[pointer + 1][1] = bestEquality2;
        } else {
          diffs.splice(pointer + 1, 1);
          pointer--;
        }
      }
    }
    pointer++;
  }
}

/**
 * Reorder and merge like edit sections.  Merge equalities.
 * Any edit section can move as long as it doesn't cross an equality.
 * @param {Array} diffs Array of diff tuples.
 * @param {boolean} fix_unicode Whether to normalize to a unicode-correct diff
 */
function diff_cleanupMerge(diffs, fix_unicode) {
  diffs.push([DIFF_EQUAL, ""]); // Add a dummy entry at the end.
  var pointer = 0;
  var count_delete = 0;
  var count_insert = 0;
  var text_delete = "";
  var text_insert = "";
  var commonlength;
  while (pointer < diffs.length) {
    if (pointer < diffs.length - 1 && !diffs[pointer][1]) {
      diffs.splice(pointer, 1);
      continue;
    }
    switch (diffs[pointer][0]) {
      case DIFF_INSERT:
        count_insert++;
        text_insert += diffs[pointer][1];
        pointer++;
        break;
      case DIFF_DELETE:
        count_delete++;
        text_delete += diffs[pointer][1];
        pointer++;
        break;
      case DIFF_EQUAL:
        var previous_equality = pointer - count_insert - count_delete - 1;
        if (fix_unicode) {
          // prevent splitting of unicode surrogate pairs.  when fix_unicode is true,
          // we assume that the old and new text in the diff are complete and correct
          // unicode-encoded JS strings, but the tuple boundaries may fall between
          // surrogate pairs.  we fix this by shaving off stray surrogates from the end
          // of the previous equality and the beginning of this equality.  this may create
          // empty equalities or a common prefix or suffix.  for example, if AB and AC are
          // emojis, `[[0, 'A'], [-1, 'BA'], [0, 'C']]` would turn into deleting 'ABAC' and
          // inserting 'AC', and then the common suffix 'AC' will be eliminated.  in this
          // particular case, both equalities go away, we absorb any previous inequalities,
          // and we keep scanning for the next equality before rewriting the tuples.
          if (
            previous_equality >= 0 &&
            ends_with_pair_start(diffs[previous_equality][1])
          ) {
            var stray = diffs[previous_equality][1].slice(-1);
            diffs[previous_equality][1] = diffs[previous_equality][1].slice(
              0,
              -1
            );
            text_delete = stray + text_delete;
            text_insert = stray + text_insert;
            if (!diffs[previous_equality][1]) {
              // emptied out previous equality, so delete it and include previous delete/insert
              diffs.splice(previous_equality, 1);
              pointer--;
              var k = previous_equality - 1;
              if (diffs[k] && diffs[k][0] === DIFF_INSERT) {
                count_insert++;
                text_insert = diffs[k][1] + text_insert;
                k--;
              }
              if (diffs[k] && diffs[k][0] === DIFF_DELETE) {
                count_delete++;
                text_delete = diffs[k][1] + text_delete;
                k--;
              }
              previous_equality = k;
            }
          }
          if (starts_with_pair_end(diffs[pointer][1])) {
            var stray = diffs[pointer][1].charAt(0);
            diffs[pointer][1] = diffs[pointer][1].slice(1);
            text_delete += stray;
            text_insert += stray;
          }
        }
        if (pointer < diffs.length - 1 && !diffs[pointer][1]) {
          // for empty equality not at end, wait for next equality
          diffs.splice(pointer, 1);
          break;
        }
        if (text_delete.length > 0 || text_insert.length > 0) {
          // note that diff_commonPrefix and diff_commonSuffix are unicode-aware
          if (text_delete.length > 0 && text_insert.length > 0) {
            // Factor out any common prefixes.
            commonlength = diff_commonPrefix(text_insert, text_delete);
            if (commonlength !== 0) {
              if (previous_equality >= 0) {
                diffs[previous_equality][1] += text_insert.substring(
                  0,
                  commonlength
                );
              } else {
                diffs.splice(0, 0, [
                  DIFF_EQUAL,
                  text_insert.substring(0, commonlength),
                ]);
                pointer++;
              }
              text_insert = text_insert.substring(commonlength);
              text_delete = text_delete.substring(commonlength);
            }
            // Factor out any common suffixes.
            commonlength = diff_commonSuffix(text_insert, text_delete);
            if (commonlength !== 0) {
              diffs[pointer][1] =
                text_insert.substring(text_insert.length - commonlength) +
                diffs[pointer][1];
              text_insert = text_insert.substring(
                0,
                text_insert.length - commonlength
              );
              text_delete = text_delete.substring(
                0,
                text_delete.length - commonlength
              );
            }
          }
          // Delete the offending records and add the merged ones.
          var n = count_insert + count_delete;
          if (text_delete.length === 0 && text_insert.length === 0) {
            diffs.splice(pointer - n, n);
            pointer = pointer - n;
          } else if (text_delete.length === 0) {
            diffs.splice(pointer - n, n, [DIFF_INSERT, text_insert]);
            pointer = pointer - n + 1;
          } else if (text_insert.length === 0) {
            diffs.splice(pointer - n, n, [DIFF_DELETE, text_delete]);
            pointer = pointer - n + 1;
          } else {
            diffs.splice(
              pointer - n,
              n,
              [DIFF_DELETE, text_delete],
              [DIFF_INSERT, text_insert]
            );
            pointer = pointer - n + 2;
          }
        }
        if (pointer !== 0 && diffs[pointer - 1][0] === DIFF_EQUAL) {
          // Merge this equality with the previous one.
          diffs[pointer - 1][1] += diffs[pointer][1];
          diffs.splice(pointer, 1);
        } else {
          pointer++;
        }
        count_insert = 0;
        count_delete = 0;
        text_delete = "";
        text_insert = "";
        break;
    }
  }
  if (diffs[diffs.length - 1][1] === "") {
    diffs.pop(); // Remove the dummy entry at the end.
  }

  // Second pass: look for single edits surrounded on both sides by equalities
  // which can be shifted sideways to eliminate an equality.
  // e.g: A<ins>BA</ins>C -> <ins>AB</ins>AC
  var changes = false;
  pointer = 1;
  // Intentionally ignore the first and last element (don't need checking).
  while (pointer < diffs.length - 1) {
    if (
      diffs[pointer - 1][0] === DIFF_EQUAL &&
      diffs[pointer + 1][0] === DIFF_EQUAL
    ) {
      // This is a single edit surrounded by equalities.
      if (
        diffs[pointer][1].substring(
          diffs[pointer][1].length - diffs[pointer - 1][1].length
        ) === diffs[pointer - 1][1]
      ) {
        // Shift the edit over the previous equality.
        diffs[pointer][1] =
          diffs[pointer - 1][1] +
          diffs[pointer][1].substring(
            0,
            diffs[pointer][1].length - diffs[pointer - 1][1].length
          );
        diffs[pointer + 1][1] = diffs[pointer - 1][1] + diffs[pointer + 1][1];
        diffs.splice(pointer - 1, 1);
        changes = true;
      } else if (
        diffs[pointer][1].substring(0, diffs[pointer + 1][1].length) ==
        diffs[pointer + 1][1]
      ) {
        // Shift the edit over the next equality.
        diffs[pointer - 1][1] += diffs[pointer + 1][1];
        diffs[pointer][1] =
          diffs[pointer][1].substring(diffs[pointer + 1][1].length) +
          diffs[pointer + 1][1];
        diffs.splice(pointer + 1, 1);
        changes = true;
      }
    }
    pointer++;
  }
  // If shifts were made, the diff needs reordering and another shift sweep.
  if (changes) {
    diff_cleanupMerge(diffs, fix_unicode);
  }
}

function is_surrogate_pair_start(charCode) {
  return charCode >= 0xd800 && charCode <= 0xdbff;
}

function is_surrogate_pair_end(charCode) {
  return charCode >= 0xdc00 && charCode <= 0xdfff;
}

function starts_with_pair_end(str) {
  return is_surrogate_pair_end(str.charCodeAt(0));
}

function ends_with_pair_start(str) {
  return is_surrogate_pair_start(str.charCodeAt(str.length - 1));
}

function remove_empty_tuples(tuples) {
  var ret = [];
  for (var i = 0; i < tuples.length; i++) {
    if (tuples[i][1].length > 0) {
      ret.push(tuples[i]);
    }
  }
  return ret;
}

function make_edit_splice(before, oldMiddle, newMiddle, after) {
  if (ends_with_pair_start(before) || starts_with_pair_end(after)) {
    return null;
  }
  return remove_empty_tuples([
    [DIFF_EQUAL, before],
    [DIFF_DELETE, oldMiddle],
    [DIFF_INSERT, newMiddle],
    [DIFF_EQUAL, after],
  ]);
}

function find_cursor_edit_diff(oldText, newText, cursor_pos) {
  // note: this runs after equality check has ruled out exact equality
  var oldRange =
    typeof cursor_pos === "number"
      ? { index: cursor_pos, length: 0 }
      : cursor_pos.oldRange;
  var newRange = typeof cursor_pos === "number" ? null : cursor_pos.newRange;
  // take into account the old and new selection to generate the best diff
  // possible for a text edit.  for example, a text change from "xxx" to "xx"
  // could be a delete or forwards-delete of any one of the x's, or the
  // result of selecting two of the x's and typing "x".
  var oldLength = oldText.length;
  var newLength = newText.length;
  if (oldRange.length === 0 && (newRange === null || newRange.length === 0)) {
    // see if we have an insert or delete before or after cursor
    var oldCursor = oldRange.index;
    var oldBefore = oldText.slice(0, oldCursor);
    var oldAfter = oldText.slice(oldCursor);
    var maybeNewCursor = newRange ? newRange.index : null;
    editBefore: {
      // is this an insert or delete right before oldCursor?
      var newCursor = oldCursor + newLength - oldLength;
      if (maybeNewCursor !== null && maybeNewCursor !== newCursor) {
        break editBefore;
      }
      if (newCursor < 0 || newCursor > newLength) {
        break editBefore;
      }
      var newBefore = newText.slice(0, newCursor);
      var newAfter = newText.slice(newCursor);
      if (newAfter !== oldAfter) {
        break editBefore;
      }
      var prefixLength = Math.min(oldCursor, newCursor);
      var oldPrefix = oldBefore.slice(0, prefixLength);
      var newPrefix = newBefore.slice(0, prefixLength);
      if (oldPrefix !== newPrefix) {
        break editBefore;
      }
      var oldMiddle = oldBefore.slice(prefixLength);
      var newMiddle = newBefore.slice(prefixLength);
      return make_edit_splice(oldPrefix, oldMiddle, newMiddle, oldAfter);
    }
    editAfter: {
      // is this an insert or delete right after oldCursor?
      if (maybeNewCursor !== null && maybeNewCursor !== oldCursor) {
        break editAfter;
      }
      var cursor = oldCursor;
      var newBefore = newText.slice(0, cursor);
      var newAfter = newText.slice(cursor);
      if (newBefore !== oldBefore) {
        break editAfter;
      }
      var suffixLength = Math.min(oldLength - cursor, newLength - cursor);
      var oldSuffix = oldAfter.slice(oldAfter.length - suffixLength);
      var newSuffix = newAfter.slice(newAfter.length - suffixLength);
      if (oldSuffix !== newSuffix) {
        break editAfter;
      }
      var oldMiddle = oldAfter.slice(0, oldAfter.length - suffixLength);
      var newMiddle = newAfter.slice(0, newAfter.length - suffixLength);
      return make_edit_splice(oldBefore, oldMiddle, newMiddle, oldSuffix);
    }
  }
  if (oldRange.length > 0 && newRange && newRange.length === 0) {
    replaceRange: {
      // see if diff could be a splice of the old selection range
      var oldPrefix = oldText.slice(0, oldRange.index);
      var oldSuffix = oldText.slice(oldRange.index + oldRange.length);
      var prefixLength = oldPrefix.length;
      var suffixLength = oldSuffix.length;
      if (newLength < prefixLength + suffixLength) {
        break replaceRange;
      }
      var newPrefix = newText.slice(0, prefixLength);
      var newSuffix = newText.slice(newLength - suffixLength);
      if (oldPrefix !== newPrefix || oldSuffix !== newSuffix) {
        break replaceRange;
      }
      var oldMiddle = oldText.slice(prefixLength, oldLength - suffixLength);
      var newMiddle = newText.slice(prefixLength, newLength - suffixLength);
      return make_edit_splice(oldPrefix, oldMiddle, newMiddle, oldSuffix);
    }
  }

  return null;
}

function diff(text1, text2, cursor_pos, cleanup) {
  // only pass fix_unicode=true at the top level, not when diff_main is
  // recursively invoked
  return diff_main(text1, text2, cursor_pos, cleanup, true);
}

diff.INSERT = DIFF_INSERT;
diff.DELETE = DIFF_DELETE;
diff.EQUAL = DIFF_EQUAL;

module.exports = diff;

},
"classify":function(module,exports,require){
'use strict';

/**
 * Form-level analytical taxonomy for the 97 conjugate-esp 2.3.6 templates.
 *
 * Input must describe ONE source variant and ONE morphological slot. Pass the
 * bare (non-clitic) form and its matching ModelFactory(sim=true) baseline. The
 * lemma may retain -se; that suffix is removed for analysing the verbal stem.
 * Source validity/region/orthographic-version and semantic availability belong
 * to the importer: this function does not declare every source form normative.
 *
 * It replays the template's relevant stem/ending changes, records their layers,
 * and compares the resulting spelling with the actual form. An unexplained
 * letter difference is always exposed as m-exceptional + residual, never zero.
 * Ordinary acute accents, including regular -ído, are not lexical irregularity.
 */

const VERSION = '1.0.0';
const ALL_MODELS = ('hablar acertar actuar engorar aguar ahincar aislar andar aunar avergonzar cabrahigar colgar contar dar desdar desosar enraizar errar estar forzar jugar pagar regar rozar sacar tropezar vaciar volcar temer caber caer coger corroer creer hacer rehacer haber mover nacer oler placer poder poner rever querer raer responder romper saber ser tañer tender tener torcer traer valer vencer ver volver yacer partir abrir asir adquirir argüir balbucir bendecir ceñir cohibir conducir corregir decir delinquir dirigir discernir distinguir dormir embaír erguir escribir huir ir lucir oír plañir podrir pudrir rehenchir rehuir reír reunir salir seguir sentir servir venir zurcir').split(' ');
const MEMBER_CACHE = new Map();
const members = text => {
  if (!MEMBER_CACHE.has(text)) MEMBER_CACHE.set(text,new Set(text.split(' ').filter(Boolean)));
  return MEMBER_CACHE.get(text);
};
const SETS = {
  eIe: members('acertar regar tropezar tender discernir sentir'),
  oUe: members('contar colgar volcar forzar engorar avergonzar mover poder torcer volver dormir'),
  eI: members('servir seguir corregir ceñir rehenchir reír'),
  hiatus: members('actuar ahincar aislar aunar cabrahigar enraizar vaciar cohibir reunir rehuir rehenchir reír'),
  strongUv: members('andar estar tener'),
  strongU: members('caber haber poder poner saber responder'),
  strongI: members('hacer rehacer querer venir'),
  strongJ: members('decir bendecir conducir traer'),
  syncFuture: members('caber haber poder saber querer'),
  dFuture: members('tener poner venir salir valer'),
  specialFuture: members('hacer rehacer decir'),
  arCqu: members('sacar ahincar volcar'),
  arGgu: members('pagar regar colgar jugar cabrahigar'),
  arZc: members('rozar forzar avergonzar tropezar enraizar'),
  gJ: members('coger dirigir corregir'),
  guG: members('distinguir seguir erguir'),
  zC: members('vencer zurcir torcer'),
  zco: members('nacer lucir conducir placer'),
  yPhonetic: members('caer corroer creer raer huir rehuir argüir oír embaír'),
  palatal: members('tañer plañir ceñir'),
  dedicated: members('hacer rehacer decir tener poner venir salir ser ir yacer'),
  irregularParticiple: members('hacer rehacer poner ver rever volver romper abrir escribir decir pudrir')
};

const extraCategories = [
  {id:'m-other-consonant',groupId:'morphology',label:'Other consonantal stems',shortLabel:'Other consonants',description:'Additional lexical consonantal extensions, including the accepted yazg- alternative of yacer. Ordinary sound-preserving spelling changes are excluded.'},
  {id:'m-u-o',groupId:'morphology',label:'Vowel change u → o',shortLabel:'u → o',description:'The alternate podr- stem of pudrir in the source paradigms. The participle is also classified by its own irregular formation.'},
  {id:'p-i-coalescence',groupId:'phonology',label:'Adjacent i coalescence',shortLabel:'i coalescence',description:'In the reír family, raised stem i merges with an unstressed ending i, as in riendo and rieron; reported separately from the stem change e → i.'},
  {id:'o-initial-h',groupId:'orthography',label:'h with root-initial ue',shortLabel:'h + ue',description:'Written h accompanying root-initial ue, including oler → huelo and desosar → deshueso. Diphthongization is counted separately.'},
  {id:'o-initial-y',groupId:'orthography',label:'Root-initial ie → ye',shortLabel:'ie / ye',description:'Initial spelling ye in the diphthongized stems of errar and erguir. This is separate from the lexical y-stems of construir and oír.'}
];

const ORDER = ('m-exceptional m-go m-zco m-oy m-y m-e-ie m-o-ue m-e-i m-o-u m-u-ue m-i-ie m-u-o m-other-consonant m-pret-uv m-pret-u m-pret-i m-pret-j m-fut-sync m-fut-d m-fut-special m-part m-imperative p-i-y p-palatal-i p-i-coalescence p-hiatus p-stress o-c-qu o-g-gu o-z-c o-g-j o-gu-g o-gu-dia o-initial-h o-initial-y o-diacritic a-impersonal a-gap').split(' ');
const RANK = new Map(ORDER.map((id,index)=>[id,index]));
const plain = text => String(text ?? '').normalize('NFC').replace(/[áéíóú]/g, c => ({á:'a',é:'e',í:'i',ó:'o',ú:'u'}[c]));
const bareLemma = lemma => String(lemma ?? '').normalize('NFC').replace(/se$/,'');
const clean = form => String(form ?? '').normalize('NFC').trim().replace(/^no\s+/, '').replace(/^(?:me|te|se|nos|os)\s+/, '');
const missing = value => value == null || /^(?:-|—|\s*)$/.test(String(value));
const last = (text, vowel, replacement) => text.replace(new RegExp('(.*)' + vowel), '$1' + replacement);

function profileInfo(profile) {
  const p = typeof profile === 'string' ? profile : profile?.id || profile?.region || 'es-tuteo';
  return {spain: p === 'es-tuteo' || p === 'castellano', vos: p === 'rioplatense' || p === 'voseo', formal:p === 'formal'};
}

function contextOf(nodeId, slotIndex, profile) {
  const i = Number.isInteger(slotIndex) ? slotIndex : 0;
  const region = profileInfo(profile);
  let context = nodeId;
  if (nodeId === 'imp-neg') context = 'sub-pres';
  if (nodeId === 'imp-aff') {
    if (i === 1 && !region.formal) context = region.vos ? 'imp-vos' : 'imp-tu';
    else if (i === 4 && region.spain) context = 'imp-vosotros';
    else context = 'sub-pres';
  }
  const presInd = context === 'ind-pres';
  const presSub = context === 'sub-pres';
  const stress = context === 'imp-tu' || (presInd && (i === 0 || i === 2 || i === 5 || i === 1 && !region.vos || i === 4 && !region.spain)) || (presSub && i !== 3 && !(i === 4 && region.spain));
  const yoOrSub = presSub || presInd && i === 0;
  const thirdPret = context === 'ind-pret' && (i === 2 || i === 5 || i === 4 && !region.spain || i === 1 && region.formal);
  const pastSub = context === 'sub-impf' || context === 'sub-fut';
  return {i,...region,context,presInd,presSub,stress,yoOrSub,thirdPret,pastSub,pretDomain:context === 'ind-pret' || pastSub,ger:context === 'ger',arSpelling:presSub || context === 'ind-pret' && i === 0};
}

function modelCatalogue() {
  return Object.fromEntries(ALL_MODELS.map(model => [model, {
    model,
    mechanisms:Object.entries(SETS).filter(([,set])=>set.has(model)).map(([key])=>key),
    baseline:members('hablar acertar actuar engorar aguar ahincar aislar andar aunar avergonzar cabrahigar colgar contar dar desdar desosar enraizar errar estar forzar jugar pagar regar rozar sacar tropezar vaciar volcar').has(model) ? 'hablar' : members('temer caber caer coger corroer creer hacer rehacer haber mover nacer oler placer poder poner rever querer raer responder romper saber ser tañer tender tener torcer traer valer vencer ver volver yacer').has(model) ? 'temer' : 'partir',
    classification:'Per realized variant and slot; see classify.cjs. Model membership alone does not classify an unchanged form.'
  }]));
}

const modelTaxonomy = modelCatalogue();

function explainClassification(input = {}) {
  const {model = '', attributes = {}, nodeId = '', slotIndex, profile, compound = false} = input;
  const lemma = bareLemma(input.lemma);
  const c = contextOf(nodeId, slotIndex, profile);
  const observations = new Map();
  const add = (id, reason) => {
    if (!observations.has(id)) observations.set(id, []);
    if (!observations.get(id).includes(reason)) observations.get(id).push(reason);
  };
  let residual = null;
  let expectedSurface = null;
  const result = () => ({
    categoryIds:[...observations.keys()].sort((a,b)=>(RANK.get(a)??999)-(RANK.get(b)??999)),
    reasons:[...observations].map(([categoryId,reasons])=>({categoryId,reason:reasons.join(' ')})),
    residual,expectedSurface,modelKnown:ALL_MODELS.includes(model),version:VERSION
  });
  const attrsD = attributes.D;
  if (missing(input.surface)) {
    // A structural non-command slot is not a defective-verb gap.
    if (attrsD && !(nodeId.startsWith('imp-') && missing(input.regularSurface))) {
      add(members('imper tercio terciop').has(attrsD) && !members('inf ger part').has(nodeId) ? 'a-impersonal' : 'a-gap', `The source variant marks this slot unavailable (${attrsD}); this is a source restriction, not missing evidence.`);
    }
    return result();
  }
  if (missing(input.regularSurface)) {
    // The importer must supply a licensed baseline for additional command views.
    if (!nodeId.startsWith('imp-')) {
      residual = `No regular baseline supplied for ${lemma}, ${nodeId}, slot ${c.i}.`;
      add('m-exceptional',residual);
    }
    return result();
  }
  let actual = clean(input.surface);
  let regular = clean(input.regularSurface);
  const lexicalParticiple = compound || nodeId === 'part' || nodeId === 'inf-perf' || nodeId === 'ger-perf' || /^(?:ind|sub)-(?:perf|plup|ant|futperf|condperf)$/.test(nodeId);
  if (lexicalParticiple) {
    // Counts for all perfect rows concern only the lexical participle.
    actual = actual.split(/\s+/).pop();
    regular = regular.split(/\s+/).pop();
    if (plain(actual) !== plain(regular)) add('m-part', `The lexical participle ${actual} departs from regular ${regular}; any shared haber form is excluded.`);
    expectedSurface = actual;
    return result();
  }
  if (nodeId === 'inf') {
    if (plain(actual) !== plain(regular)) {
      residual = `Infinitive ${actual} differs from its regular-model lexical form ${regular}.`;
      add('m-exceptional',residual);
    }
    expectedSurface = actual;
    return result();
  }
  const letterChange = plain(actual) !== plain(regular);
  const spellingChange = actual !== regular;
  if (!spellingChange) return result();
  if (actual === 'dé' || actual === 'sé') add('o-diacritic', `The acute accent in ${actual} distinguishes a grammatical homograph.`);

  let root = lemma.slice(0,-2);
  const initialRoot = root;
  let suffix = regular.slice(root.length);
  // Underlying forms are preferred; no reflexive-clitic stress is classified.
  if (!plain(regular).startsWith(plain(root))) {
    residual = `Regular-model form ${regular} does not begin with the expected stem ${root}. Supply the underlying form without clitics.`;
    add('m-exceptional',residual);
    return result();
  }
  const version = String(attributes.V ?? '0');
  const changeRoot = (next, id, reason) => {
    if (root !== next) { root = next; add(id, reason); }
  };
  const changeSuffix = (next, id, reason) => {
    if (suffix !== next) { suffix = next; add(id,reason); }
  };
  const exceptional = reason => {
    if (letterChange) {
      add('m-exceptional',reason);
      expectedSurface = actual;
      return true;
    }
    return false;
  };

  // Dedicated singular imperatives must be recognized before source-present
  // morphology; e.g. ten has neither the stem tien- nor the stem teng-.
  if (nodeId === 'imp-aff' && c.i === 1 && !c.formal && SETS.dedicated.has(model)) {
    let dedicated = null;
    if (!c.vos && members('tener poner venir salir').has(model)) dedicated = root;
    if (!c.vos && members('hacer rehacer').has(model) && version === '0') dedicated = root.replace(/c$/,'z');
    if (!c.vos && model === 'decir' && version === '0') dedicated = root.replace(/ec$/,'i');
    if (model === 'ser') dedicated = 'sé';
    if (model === 'ir') dedicated = c.vos ? 'andá' : 've';
    if (!c.vos && model === 'yacer' && version !== '0') dedicated = root.replace(/c$/,'z');
    if (dedicated && plain(dedicated) === plain(actual) && letterChange) {
      add('m-imperative',`Dedicated ${c.vos?'vos':'tú'} command ${actual}, rather than regular-model ${regular}.`);
      if (members('hacer rehacer yacer').has(model)) add('o-z-c','Final z preserves the consonant represented by c before e in the lexical stem.');
      expectedSurface = dedicated;
      return result();
    }
  }

  // Fully exceptional allomorphs and endings have explicit model/node bounds.
  if (members('ser ir').has(model) && (members('ind-pres ind-impf ind-pret sub-pres sub-impf sub-fut').has(c.context) || model === 'ir' && c.ger)) {
    if (c.presInd && c.i === 0 && /oy$/.test(actual)) add('m-oy',`First-person -oy form ${actual}; no general -oy-to-subjunctive rule is assumed.`);
    if (exceptional(`${model} uses a suppletive or otherwise exceptional stem/ending in this slot (${actual}; regular-model ${regular}).`)) return result();
  }
  if (model === 'haber' && (c.presInd || c.presSub)) {
    if (exceptional(`The haber template has the exceptional auxiliary stem/ending ${actual}, compared with regular-model ${regular}.`)) return result();
  }
  if (members('caber saber').has(model) && c.yoOrSub) {
    if (exceptional(`The ${model} template uses a lexical mixed stem in this slot (${actual}; regular-model ${regular}).`)) return result();
  }
  if (model === 'balbucir' && c.yoOrSub) {
    if (exceptional(`The source balbucir template uses the balbuce-/-e- alternative in this slot (${actual}).`)) return result();
  }
  if (members('ver rever').has(model) && (c.yoOrSub || c.context === 'ind-impf')) {
    if (exceptional(`The ${model} template retains an additional e in this stem (${actual}; regular-model ${regular}).`)) return result();
  }
  if (members('dar desdar').has(model) && c.pretDomain) {
    if (exceptional(`The ${model} template uses exceptional second/third-conjugation-type preterite endings and their subjunctive continuation (${actual}).`)) return result();
  }

  // Strong preterite roots and their inherited past/future-subjunctive stems.
  let strong = null;
  if (c.pretDomain) {
    if (SETS.strongUv.has(model)) {
      strong = 'm-pret-uv';
      changeRoot(model === 'tener' ? root.replace(/en$/,'uv') : root + 'uv',strong,'Strong uv-preterite stem, including its past/future-subjunctive continuation.');
    } else if (SETS.strongU.has(model) && (model !== 'responder' || c.context === 'ind-pret')) {
      strong = 'm-pret-u';
      const next = model === 'caber' || model === 'saber' ? root.replace(/ab/,'up') : model === 'haber' ? root.replace(/a/,'u') : model === 'poder' ? root.replace(/o/,'u') : model === 'poner' ? root.replace(/on$/,'us') : root.replace(/sp.*/,'p') + 'us';
      changeRoot(next,strong,'Strong u-preterite stem, including its licensed subjunctive continuation.');
    } else if (SETS.strongI.has(model)) {
      strong = 'm-pret-i';
      changeRoot(model === 'querer' ? root.replace(/er$/,'is') : model === 'venir' ? root.replace(/en$/,'in') : last(root,'a','i'),strong,'Strong i-preterite stem, including its past/future-subjunctive continuation.');
      if (members('hacer rehacer').has(model) && c.context === 'ind-pret' && (c.i === 2 || c.i === 1 && c.formal)) changeRoot(root.replace(/c$/,'z'),'o-z-c','The strong hic- stem is written hiz- before o, preserving its consonant.');
    } else if (SETS.strongJ.has(model)) {
      strong = 'm-pret-j';
      changeRoot(members('decir bendecir').has(model) ? root.replace(/ec/,'ij') : model === 'conducir' ? last(root,'c','j') : root+'j',strong,'Strong j-preterite stem; its plural/past-subjunctive endings omit the regular initial i.');
    } else if (model === 'placer' && version !== '0' && (c.i === 2 || c.i === 1 && c.formal)) {
      strong = 'm-pret-u';
      changeRoot(root.replace(/ac/,'ug'),strong,'The source admits the exceptional plug- alternative in this third-person slot.');
      if (c.pastSub) changeRoot(root+'u','o-g-gu','Strong plug- is written plugu- before the initial i of the subjunctive ending.');
    }
    if (strong) {
      if (c.context === 'ind-pret') {
        const standard = {é:'e',aste:'iste',ó:'o',amos:'imos',asteis:'isteis',aron:'ieron',í:'e','ió':'o'};
        suffix = standard[suffix] || suffix;
        if (strong === 'm-pret-j') suffix = suffix.replace(/^i(?=eron)/,'');
      } else {
        if (lemma.endsWith('ar')) suffix = suffix.replace(/^a/,'ie').replace(/^á/,'ié');
        if (strong === 'm-pret-j') suffix = suffix.replace(/^i/,'');
      }
    }
  }

  // Future/conditional allomorphs are local to those nodes.
  if (members('ind-fut ind-cond').has(c.context)) {
    if (SETS.syncFuture.has(model)) changeSuffix(suffix.replace(/^e/,''),'m-fut-sync','The future/conditional stem drops the thematic e.');
    else if (SETS.dFuture.has(model)) changeSuffix(suffix.replace(/^[ei]/,'d'),'m-fut-d','The future/conditional stem replaces the thematic vowel with d.');
    else if (members('hacer rehacer').has(model)) {
      changeRoot(root.replace(/c$/,''),'m-fut-special','The hacer-family future/conditional stem is har-, with derivative prefix preserved.');
      suffix = suffix.replace(/^e/,'');
    } else if (model === 'decir' && version !== '2') changeRoot(root.replace(/ec/,''),'m-fut-special','The decir-family future/conditional stem is dir- in this admitted source variant.');
  }

  // Stressed vowel alternation. yo of tener/venir is a separate consonantal stem.
  if (!strong && c.stress) {
    if (SETS.eIe.has(model)) changeRoot(last(root,'e','ie'),'m-e-ie','The root vowel e diphthongizes to ie in this stressed slot.');
    else if (SETS.oUe.has(model)) {
      const next = members('colgar forzar avergonzar').has(model) ? root.replace(/o/,'ue') : model === 'engorar' ? root.replace(/or$/,'uer') : last(root,'o','ue');
      changeRoot(next,'m-o-ue','The root vowel o diphthongizes to ue in this stressed slot.');
    } else if (model === 'jugar') changeRoot(root.replace(/g/,'eg'),'m-u-ue','The jugar-family root has u → ue in this stressed slot.');
    else if (model === 'adquirir') changeRoot(root.replace(/ir/,'ier'),'m-i-ie','The adquirir-family root has i → ie in this stressed slot.');
    else if (model === 'querer') changeRoot(root.replace(/ue/,'uie'),'m-e-ie','The stressed querer stem is quier-.');
    else if (members('tener venir').has(model) && !c.yoOrSub) changeRoot(last(root,'e','ie'),'m-e-ie','The stressed stem has e → ie; its separate first-person/subjunctive g-stem is excluded.');
    else if (model === 'oler' || model === 'desosar') {
      changeRoot(model === 'oler' ? root.replace(/^o/,'ue') : root.replace(/o/,'ue'),'m-o-ue','The root vowel o diphthongizes to ue.');
      changeRoot(model === 'oler' ? root.replace(/^ue/,'hue') : root.replace(/ue/,'hue'),'o-initial-h','Root-initial ue is written with h, including a prefixed root.');
    } else if (model === 'errar') {
      changeRoot('i'+root,'m-e-ie','The initial e diphthongizes to ie.');
      changeRoot(root.replace(/^ie/,'ye'),'o-initial-y','Root-initial ie is written ye.');
    }
  }

  // Alternating reduced vowels in -ir stems and the exceptional gerunds.
  const reducedZone = c.ger || c.thirdPret || c.pastSub;
  if (!strong && SETS.eI.has(model) && (c.stress || c.presSub || reducedZone)) {
    changeRoot(last(root,'e','i'),'m-e-i','The relevant source stem raises e to i in this slot.');
  }
  if (!strong && model === 'sentir' && (reducedZone || c.presSub && !c.stress)) changeRoot(last(root,'e','i'),'m-e-i','The sentir-family unstressed/third-person-past stem raises e to i.');
  if (!strong && model === 'dormir' && (reducedZone || c.presSub && !c.stress)) changeRoot(last(root,'o','u'),'m-o-u','The dormir-family unstressed/third-person-past stem raises o to u.');
  if (model === 'poder' && c.ger) changeRoot(root.replace(/o/,'u'),'m-o-u','The exceptional poder gerund raises o to u.');
  if (model === 'venir' && c.ger) changeRoot(root.replace(/en$/,'in'),'m-e-i','The venir gerund uses vin-.');
  if (!strong && members('decir bendecir').has(model) && (c.stress || c.presSub || c.ger)) changeRoot(last(root,'e','i'),'m-e-i','The decir-family present/gerund stem raises e to i.');

  if (model === 'erguir' && !strong) {
    if (c.stress && version === '0') {
      changeRoot(root.replace(/^e/,'ie'),'m-e-ie','The stressed erguir alternative diphthongizes initial e to ie.');
      changeRoot(root.replace(/^ie/,'ye'),'o-initial-y','Root-initial ie is written ye.');
    } else if (reducedZone || c.presSub || c.stress) changeRoot(root.replace(/^e/,'i'),'m-e-i','The erguir variant uses the raised irg-/irgu- stem.');
  }

  // Podrir/pudrir have cross-paradigm stem alternatives beyond stressed slots.
  if (model === 'podrir' && plain(actual).startsWith(plain(initialRoot.replace(/o/,'u'))) && !plain(actual).startsWith(plain(initialRoot))) changeRoot(root.replace(/o/,'u'),'m-o-u','This admitted podrir variant uses the alternate pudr- stem.');
  if (model === 'pudrir' && plain(actual).startsWith(plain(initialRoot.replace(/u/,'o'))) && !plain(actual).startsWith(plain(initialRoot))) changeRoot(root.replace(/u/,'o'),'m-u-o','This admitted pudrir variant uses the alternate podr- stem.');

  // First-person -oy and consonantal present stems.
  if (members('dar desdar estar').has(model) && c.presInd && c.i === 0) changeSuffix(suffix+'y','m-oy','The first-person present ends in -oy.');
  if (c.yoOrSub) {
    if (members('asir tener poner venir salir valer').has(model)) changeRoot(root+'g','m-go','A consonantal g-stem appears in the first-person present and the corresponding subjunctive slots.');
    else if (members('caer traer oír').has(model) || model === 'raer' && version === '0' || model === 'corroer' && version === '1') changeRoot(root+'ig','m-go','The lexical -ig- present stem supplies this first-person/subjunctive form.');
    else if (members('hacer rehacer').has(model)) changeRoot(root.replace(/c$/,'g'),'m-go','The hacer-family present stem has final g.');
    else if (members('decir bendecir').has(model)) changeRoot(root.replace(/c$/,'g'),'m-go','The raised decir-family stem also has final g.');
    else if (SETS.zco.has(model)) {
      if (model === 'placer' && version !== '0' && (c.i === 2 || c.i === 1 && c.formal) && c.presSub) {
        if (exceptional(`The source placer variant supplies the exceptional pleg- subjunctive in ${actual}.`)) return result();
      }
      changeRoot(root.replace(/s?c$/,'zc'),'m-zco','The consonantal present stem has the lexical -zc- extension.');
    } else if (model === 'yacer') {
      if (version === '0') changeRoot(root.replace(/c$/,'zc'),'m-zco','The preferred yacer present stem is yazc-.');
      else if (version === '1') changeRoot(root.replace(/c$/,'g'),'m-go','This accepted yacer alternative has the yag- stem.');
      else {
        changeRoot(root.replace(/c$/,'zg'),'m-other-consonant','This accepted yacer alternative has the extended yazg- stem.');
        add('m-go','The yazg- alternative belongs to the extended g-stem series.');
      }
    }
  }

  // Lexical present y vs ending i→y are kept apart.
  if ((members('huir rehuir argüir').has(model) && (c.stress || c.presSub)) || model === 'oír' && c.stress && !c.yoOrSub || model === 'embaír' && c.yoOrSub || model === 'raer' && version !== '0' && c.yoOrSub || model === 'corroer' && version === '2' && c.yoOrSub) changeSuffix('y'+suffix,'m-y','A lexical present y-stem is used in this slot; this is not the intervocalic i of a past/gerund ending.');
  if (SETS.yPhonetic.has(model) && reducedZone || model === 'traer' && c.ger) changeSuffix(suffix.replace(/^i/,'y'),'p-i-y','Unstressed ending i becomes consonantal y between vowels.');
  if (SETS.palatal.has(model) && reducedZone) changeSuffix(suffix.replace(/^i/,''),'p-palatal-i','The initial i of the ending is absent after the palatal consonant.');
  if (model === 'reír' && reducedZone) changeSuffix(suffix.replace(/^i/,''),'p-i-coalescence','Raised stem i and the initial unstressed i of the ending coalesce.');

  // Sound-preserving spelling adjustments, after morphological stem changes.
  if (SETS.arCqu.has(model) && c.arSpelling) changeRoot(root.replace(/c$/,'qu'),'o-c-qu','c is written qu before the front-vowel ending, preserving /k/.');
  if (SETS.arGgu.has(model) && c.arSpelling) changeRoot(root+'u','o-g-gu','g is written gu before the front-vowel ending, preserving /g/.');
  if (SETS.arZc.has(model) && c.arSpelling) changeRoot(root.replace(/z$/,'c'),'o-z-c','z is written c before the front-vowel ending.');
  if (SETS.gJ.has(model) && c.yoOrSub) changeRoot(root.replace(/g$/,'j'),'o-g-j','g is written j before a/o to preserve the stem consonant.');
  if (SETS.guG.has(model) && c.yoOrSub) changeRoot(root.replace(/u$/,''),'o-gu-g','Silent u of gu is omitted before a/o.');
  if (SETS.zC.has(model) && c.yoOrSub) changeRoot(root.replace(/c$/,'z'),'o-z-c','c is written z before a/o to preserve the stem consonant.');
  if (model === 'delinquir' && c.yoOrSub) changeRoot(root.replace(/qu/,'c'),'o-c-qu','qu is written c before a/o, preserving /k/.');
  if (model === 'aguar' && c.arSpelling) changeRoot(root.replace(/u$/,'ü'),'o-gu-dia','Diaeresis preserves pronounced u before the front-vowel ending.');
  if (members('engorar avergonzar contar').has(model) && c.stress && root.includes('gue')) changeRoot(root.replace(/gue/,'güe'),'o-gu-dia','The u of the diphthong is written ü after g before e.');
  if (model === 'argüir' && (c.stress || c.presSub || reducedZone)) changeRoot(root.replace(/ü/,'u'),'o-gu-dia','The diaeresis is omitted when u is followed by consonantal y.');

  // Lexically selected hiatus: predictable ending accents are deliberately not
  // counted here. The stem itself carries the marked i/u in stressed slots.
  if (SETS.hiatus.has(model) && c.stress) {
    let next = root;
    if (members('actuar aunar reunir rehuir').has(model)) next = model === 'actuar' ? last(root,'u','ú') : root.replace(/u/,'ú');
    else next = members('ahincar aislar cabrahigar').has(model) ? root.replace(/i/,'í') : last(root,'i','í');
    changeRoot(next,'p-hiatus','This lexical pattern stresses a stem i/u in hiatus rather than treating the sequence as a diphthong.');
  }
  if (members('estar desdar rever').has(model) && c.stress && !c.yoOrSub && actual !== regular && plain(actual) === plain(regular) || members('estar desdar').has(model) && c.presSub && c.stress && actual !== regular) add('p-stress','This template selects exceptional lexical stress in the indicated slot; ordinary ending accents are not counted.');

  expectedSurface = root + suffix;
  if (plain(expectedSurface) !== plain(actual)) {
    residual = `Template ${model || '(unknown)'}, ${nodeId} slot ${c.i}: ${actual} remains different from explained baseline ${expectedSurface} (regular ${regular}).`;
    add('m-exceptional',residual);
  }
  return result();
}

function classify(input) { return explainClassification(input).categoryIds; }

module.exports = Object.freeze({classify,explainClassification,extraCategories,modelTaxonomy,version:VERSION});

},
"runtime-core":function(module,exports,require){
'use strict';

// The same adapter is used by the offline release builder and the browser.
// It realizes only published template assignments: there is no unknown-verb prediction.
const SIMPLE = {
  'ind-pres':['Indicativo','Presente'], 'ind-impf':['Indicativo','PreteritoImperfecto'],
  'ind-pret':['Indicativo','PreteritoIndefinido'], 'ind-fut':['Indicativo','FuturoImperfecto'],
  'ind-cond':['Indicativo','CondicionalSimple'], 'sub-pres':['Subjuntivo','Presente'],
  'sub-impf':['Subjuntivo','PreteritoImperfectoRa','PreteritoImperfectoSe'],
  'sub-fut':['Subjuntivo','FuturoImperfecto'],
  'imp-aff':['Imperativo','Afirmativo'], 'imp-neg':['Imperativo','Negativo'],
  inf:['Impersonal','Infinitivo'], ger:['Impersonal','Gerundio'], part:['Impersonal','Participio']
};
const COMPOUND = {
  'ind-perf':['Indicativo','PreteritoPerfecto'], 'ind-plup':['Indicativo','PreteritoPluscuamperfecto'],
  'ind-ant':['Indicativo','PreteritoAnterior'], 'ind-futperf':['Indicativo','FuturoPerfecto'],
  'ind-condperf':['Indicativo','CondicionalCompuesto'], 'sub-perf':['Subjuntivo','PreteritoPerfecto'],
  'sub-plup':['Subjuntivo','PreteritoPluscuamperfectoRa','PreteritoPluscuamperfectoSe'],
  'sub-futperf':['Subjuntivo','FuturoPerfecto']
};
const REGIONS = {'es-tuteo':'castellano','am-tuteo':'canarias',rioplatense:'voseo'};
const RESTRICTIONS = {
  imper:'The source distinguishes an impersonal, third-person-singular use.',
  terciop:'The source distinguishes a use limited to third-person forms.',
  tercio:'The source limits this use to third-person simple forms and the infinitive.',
  imorfo:'The source records a restricted paradigm with endings beginning in i.',
  eimorfo:'The source records a restricted paradigm with endings beginning in e or i.',
  bimorfop:'The source records only the infinitive and participle for this variant.',
  bimorfog:'The source records only the infinitive and gerund for this variant.',
  trimorfo:'The source records a severely restricted paradigm for this lexical entry.',
  omorfo:'The source records a tense-restricted habitual construction.',
  osmorfo:'The source records a tense-restricted habitual construction.',
  ogmorfo:'The source records a restricted preterite-based use.'
};
const NO_AFF = new Set(['imper','tercio','terciop','bimorfop','omorfo','osmorfo','ogmorfo']);
const NO_NEG = new Set(['imper','tercio','terciop','bimorfop','ogmorfo']);
const uniq = list => [...new Set(list)];
const exists = s => typeof s === 'string' && s !== '-' && s.trim() !== '';
const alternatives = s => exists(s) ? s.split('/').map(x=>x.trim()).filter(Boolean) : [];
const bareOf = lemma => lemma.endsWith('se') ? lemma.slice(0,-2) : lemma;
const clone = x => JSON.parse(JSON.stringify(x));

function attachRuntime(data, ModelFactory, classifier) {
  const factory = new ModelFactory();
  const verbs = new Map(data.verbs.map(v=>[v.id,v]));
  const nodeIndex = new Map(data.nodes.map((n,i)=>[n.id,i]));
  const profileIndex = new Map(data.profiles.map((p,i)=>[p.id,i]));
  const nodeMap = new Map(data.nodes.map(n=>[n.id,n]));
  const categoryBits = new Map(data.categories.map((c,i)=>[c.id,2**i]));
  const categoryGroup = new Map(data.categories.map(c=>[c.id,c.groupId]));
  const cache = new Map();
  const CACHE_LIMIT = 40;
  let realizationCount = 0;

  function slots(profile, command) {
    const informal = profile === 'rioplatense' ? 'vos' : 'tú';
    if(command) return ['structurally inapplicable',informal,'usted','nosotros / nosotras',profile==='es-tuteo'?'vosotros / vosotras':'ustedes','ustedes'];
    return ['yo',informal,'él / ella / usted','nosotros / nosotras',profile==='es-tuteo'?'vosotros / vosotras':'ustedes','ellos / ellas / ustedes'];
  }
  function indices(profile, command) {
    return command ? (profile==='es-tuteo'?[1,2,3,4,5]:[1,2,3,5]) : (profile==='es-tuteo'?[0,1,2,3,4,5]:[0,1,2,3,5]);
  }

  function getModelTable(lemma, model, region, attributes, simulation=false) {
    const instance=factory.getModel(lemma,model,region,attributes,simulation);
    if(!instance) throw new Error(`Unknown source model: ${model}`);
    const table=instance.getConjugation();
    // Upstream imperative arrays contain informal 2s, 1p and 2p only.
    // Complete the usted/ustedes views from the source's formal-address model.
    if(region!=='formal') {
      const formal=factory.getModel(lemma,model,'formal',attributes,simulation).getConjugation();
      for(const polarity of ['Afirmativo','Negativo']) {
        table.Imperativo[polarity][2]=formal.Imperativo[polarity][1];
        table.Imperativo[polarity][5]=formal.Imperativo[polarity][4];
      }
    }
    return table;
  }

  function correctTable(table, lemma, model, attributes, region) {
    const bare=bareOf(lemma), reflexive=lemma.endsWith('se');
    if(bare==='haber') {
      if(attributes.D==='imper') table.Indicativo.Presente[2]='hay';
      for(const polarity of ['Afirmativo','Negativo']) table.Imperativo[polarity]=Array(6).fill('-');
    }
    if(bare==='soler') {
      // DPD: habitual soler has rare compounds, but no future/conditional/commands.
      const unrestricted=factory.getModel(lemma,model,region,{}).getConjugation();
      table.Impersonal.Participio=unrestricted.Impersonal.Participio;
      for(const key of ['PreteritoPerfecto','PreteritoPluscuamperfecto','PreteritoAnterior']) table.Indicativo[key]=unrestricted.Indicativo[key];
      for(const key of ['PreteritoPerfecto','PreteritoPluscuamperfectoRa','PreteritoPluscuamperfectoSe']) table.Subjuntivo[key]=unrestricted.Subjuntivo[key];
      for(const polarity of ['Afirmativo','Negativo']) table.Imperativo[polarity]=Array(6).fill('-');
    }
    if(bare==='balbucir') {
      // Balbucear supplies these in usage, but is a separate lexical entry.
      table.Indicativo.Presente[0]='-';
      table.Subjuntivo.Presente=Array(6).fill('-');
      table.Imperativo.Negativo=Array(6).fill('-');
      for(const i of [2,3,5]) table.Imperativo.Afirmativo[i]='-';
      if(region!=='castellano') table.Imperativo.Afirmativo[4]='-';
    }
    if(bare==='erguir'&&region==='voseo') table.Imperativo.Afirmativo[1]=reflexive?'erguite':'erguí';
    if(bare==='ir'&&region==='voseo') table.Imperativo.Afirmativo[1]=reflexive?'andate':'andá';
    // The source's estar 2s is a morphological stem; current direct commands use estate.
    if(bare==='estar'&&!attributes.D) table.Imperativo.Afirmativo[1]='estate';
    return table;
  }

  function templatesFor(v) {
    return (v.templates||[]).filter(([lemma,model,attrs={}])=>attrs.M!=='false'&&!(bareOf(lemma)==='abolir'&&attrs.D)).map(([lemma,model,attrs={}])=>{
      if(bareOf(lemma)==='sobrescribir'&&attrs.PS){const updated={...attrs};delete updated.PS;return[lemma,model,updated];}
      return[lemma,model,attrs];
    });
  }

  function realize(verbId, profile) {
    const key=verbId+'|'+profile;
    if(cache.has(key)) { const value=cache.get(key);cache.delete(key);cache.set(key,value);return value; }
    const v=verbs.get(verbId); if(!v) return null;
    const region=REGIONS[profile]; if(!region) throw new Error(`Unknown regional profile: ${profile}`);
    const assessment={};
    for(const n of data.nodes) assessment[n.id]={status:'reviewed',validationBasis:'source-model-classification',records:[],reviewedGroups:data.groups.map(g=>g.id),obligationReviewed:false,note:'Every assigned source model is classified for this inventory and address profile. This is algorithmic source coverage, not an independent normative audit of each lemma.'};
    const specs=templatesFor(v);
    for(let specIndex=0;specIndex<specs.length;specIndex++) {
      const [sourceEntry,model,attributes={}]=specs[specIndex];
      const bare=bareOf(sourceEntry);
      const underlying=correctTable(getModelTable(bare,model,region,attributes),bare,model,attributes,region);
      const actual=sourceEntry===bare ? underlying : correctTable(getModelTable(sourceEntry,model,region,attributes),sourceEntry,model,attributes,region);
      const regular=getModelTable(bare,model,region,{},true);
      const variantId=[sourceEntry,model,...Object.entries(attributes).map(([k,val])=>`${k}=${val}`)].join(':');
      const correctionIds=[];
      if(['abolir','haber','soler','estar','erguir','sobrescribir','balbucir'].includes(bare)) correctionIds.push('rae-'+bare);
      if(bare==='ir'&&profile==='rioplatense') correctionIds.push('voseo');
      const sourceIds=uniq(['conjugate-esp',...correctionIds]);
      const restrictionId=['imper','terciop','tercio'].includes(attributes.D)?'a-impersonal':'a-gap';
      const senseNote=attributes.D?RESTRICTIONS[attributes.D]||'A source-defined restricted variant.':'';
      const pronominalNote=sourceEntry.endsWith('se')?'Pronominal use; counted under the same reporting lemma when a bare entry exists.':'';
      const variationNote=specs.length>1?'The inventory retains the source’s alternative models and uses; availability is variant-specific.':'';

      function record(nodeId,surface,underSurface,regularSurface,slotIndex,paradigm,compound=false) {
        const n=nodeMap.get(nodeId), isCommand=n.group==='commands';
        const scalar=n.group==='nonfinite';
        const surfaceExists=exists(surface);
        if(bare==='estar'&&nodeId==='imp-aff'&&slotIndex===1&&!attributes.D) underSurface='está';
        const analysis=surfaceExists?classifier.explainClassification({lemma:bare,model,attributes,nodeId,slotIndex,surface:underSurface,regularSurface,profile,compound}):null;
        if(analysis?.residual) throw new Error(analysis.residual);
        let categoryIds=analysis?analysis.categoryIds:[];
        let availability=surfaceExists?'available':'gap';
        let note=[senseNote,pronominalNote].filter(Boolean).join(' ');
        if(!surfaceExists) {
          categoryIds=[scalar?'a-gap':restrictionId];
          note+=(note?' ':'')+'No form is supplied by this source variant for this slot; other variants or senses may have one.';
        }
        if(attributes.D&&restrictionId==='a-impersonal'&&surfaceExists&&!scalar) {
          categoryIds.push(restrictionId);
          availability='restricted';
        }
        if(bare==='haber'&&isCommand) {
          categoryIds=['a-gap'];availability='gap';
          note='No productive direct imperative in contemporary usage (DPD). Historical habe/habed are outside this edition.';
        }
        if(bare==='estar'&&nodeId==='imp-aff'&&slotIndex===1&&!attributes.D) {
          categoryIds.push('a-gap');availability='restricted';
          note='The contemporary singular affirmative command is pronominal: estate (DPD).';
        }
        if(bare==='erguir'&&nodeId==='imp-aff'&&slotIndex===1&&profile==='rioplatense') note='Rioplatense vos command erguí, with the regular stressed infinitive-based ending (RAE model).';
        if(bare==='ir'&&nodeId==='imp-aff'&&slotIndex===1&&profile==='rioplatense') {
          categoryIds=['m-imperative'];note='Rioplatense substitutes the command of andar: andá / andate (DPD voseo).';
        }
        if(bare==='soler') note+=(note?' ':'')+'Habitual soler: compounds are rare; future, conditional and commands are unavailable in this scope (DPD).';
        if(bare==='balbucir'&&!surfaceExists) note='The first-person present and simple present subjunctive of balbucir are unavailable (DPD). Balbucear supplies replacement forms but remains a separate lemma.';
        if(compound) note+=(note?' ':'')+'Morphological, sound and spelling tags describe only the lexical participle. Haber is not added to lexical counts.';
        if(attributes.PS) note+=(note?' ':'')+'The -pt- participle alternative is regional; the source does not exhaustively assign alternatives to individual countries.';
        if(!note&&variationNote&&specs.length>1) note=variationNote;
        const targetedCorrection=bare==='abolir'||bare==='haber'&&(isCommand||nodeId==='ind-pres'&&attributes.D==='imper')||bare==='soler'&&(compound||nodeId==='part'||isCommand)||bare==='estar'&&nodeId==='imp-aff'&&slotIndex===1||bare==='erguir'&&nodeId==='imp-aff'&&slotIndex===1&&profile==='rioplatense'||bare==='sobrescribir'&&(compound||nodeId==='part')||bare==='balbucir'&&!surfaceExists||bare==='ir'&&nodeId==='imp-aff'&&slotIndex===1&&profile==='rioplatense';
        categoryIds=uniq(categoryIds);
        for(const id of categoryIds) if(!categoryBits.has(id)) throw new Error(`Unknown category ${id} for ${bare}/${nodeId}`);
        assessment[nodeId].records.push({
          surface:surfaceExists?surface:null,slot:scalar?'non-finite':slots(profile,isCommand)[slotIndex],slotIndex,
          categoryIds,sourceIds:targetedCorrection?sourceIds:['conjugate-esp'],availability,normativeStatus:'accepted',normativeReview:targetedCorrection?'targeted-corrections':'source-only',
          variantId,sourceEntry,model,paradigm,regularBaseline:regularSurface,mechanisms:analysis?.reasons||[],optional:specs.length>1||String(actual.Impersonal.Participio).includes('/'),note
        });
      }

      for(const [nodeId,descriptor] of Object.entries(SIMPLE)) {
        const [mood,...tenses]=descriptor;
        const command=mood==='Imperativo';
        for(const tense of tenses) {
          if(mood==='Impersonal') {
            const display=alternatives(actual[mood][tense]);
            const underlyingAlts=alternatives(underlying[mood][tense]);
            const standard=regular[mood][tense];
            if(!display.length) record(nodeId,null,null,standard,null,tense);
            else display.forEach((s,i)=>record(nodeId,s,underlyingAlts[i]||underlyingAlts[0]||s,standard,null,tense));
          } else {
            for(const i of indices(profile,command)) {
              const s=actual[mood][tense][i];
              const u=underlying[mood][tense][i],r=regular[mood][tense][i];
              // Source -s choices are represented separately only when actually supplied.
              const alts=alternatives(s),ualts=alternatives(u);
              if(!alts.length) record(nodeId,null,null,r,i,tense);
              else alts.forEach((form,j)=>record(nodeId,form,ualts[j]||ualts[0]||form,r,i,tense));
            }
          }
        }
      }

      const parts=alternatives(actual.Impersonal.Participio);
      const underlyingParts=alternatives(underlying.Impersonal.Participio);
      const regularPart=regular.Impersonal.Participio;
      for(const [nodeId,[mood,...tenses]] of Object.entries(COMPOUND)) {
        for(const tense of tenses) for(const i of indices(profile,false)) {
          const supplied=actual[mood][tense][i];
          if(!exists(supplied)||!parts.length) { record(nodeId,null,null,regularPart,i,tense,true);continue; }
          // Keep the source's auxiliary/clitic prefix and substitute every licensed participle variant.
          const prefix=supplied.slice(0,supplied.lastIndexOf(' ')+1);
          parts.forEach((part,j)=>record(nodeId,prefix+part,underlyingParts[j]||part,regularPart,i,tense,true));
        }
      }
      for(const nodeId of ['inf-perf','ger-perf']) {
        if(!parts.length) record(nodeId,null,null,regularPart,null,nodeId,true);
        else {
          const aux=nodeId==='inf-perf'?(sourceEntry.endsWith('se')?'haberse':'haber'):(sourceEntry.endsWith('se')?'habiéndose':'habiendo');
          parts.forEach((part,j)=>record(nodeId,`${aux} ${part}`,underlyingParts[j]||part,regularPart,null,nodeId,true));
        }
      }
      if(bare==='ir') {
        const command=assessment['imp-aff'].records;
        const nosotros=command.find(r=>r.sourceEntry===sourceEntry&&r.slotIndex===3);
        if(nosotros)command.push({...nosotros,surface:sourceEntry.endsWith('se')?'vámonos':'vamos',categoryIds:['m-imperative'],sourceIds:['rae-ir'],variantId:variantId+':exhortative',optional:true,normativeReview:'targeted-corrections',mechanisms:[],note:'Accepted exhortative command alternative (DPD ir). This form is not inserted into ordinary present subjunctive.'});
        if(sourceEntry==='irse'&&profile==='es-tuteo') {
          const vosotros=command.find(r=>r.sourceEntry===sourceEntry&&r.slotIndex===4);
          if(vosotros){
            vosotros.categoryIds=uniq([...vosotros.categoryIds,'m-imperative']);
            vosotros.sourceIds=uniq([...vosotros.sourceIds,'rae-ir']);
            vosotros.note+=' Irse retains d in the traditional vosotros command idos, unlike regular pronominal commands.';
            command.push({...vosotros,surface:'iros',sourceIds:['rae-ir'],variantId:variantId+':colloquial',optional:true,normativeReview:'targeted-corrections',note:'Accepted colloquial vosotros command alternative to idos (DPD ir).'});
          }
        }
      }
    }

    for(const a of Object.values(assessment)) {
      const merged=new Map();
      for(const record of a.records) {
        const key=JSON.stringify([record.surface,record.slot,record.paradigm,record.categoryIds,record.availability,record.sourceEntry,record.note]);
        const existing=merged.get(key);
        if(existing) { existing.sourceIds=uniq([...existing.sourceIds,...record.sourceIds]);existing.variantIds=uniq([...(existing.variantIds||[existing.variantId]),record.variantId]); }
        else merged.set(key,record);
      }
      a.records=[...merged.values()];
      if(!a.records.length) throw new Error(`Empty assessment: ${verbId}/${profile}`);
    }
    realizationCount++;
    cache.set(key,assessment);
    if(cache.size>CACHE_LIMIT) cache.delete(cache.keys().next().value);
    return assessment;
  }

  function summarizeAssessment(a) {
    const records=a?.records||[];
    return {categoryIds:uniq(records.flatMap(r=>r.categoryIds||[])),complete:!!a,available:records.some(r=>r.surface&&r.availability!=='gap'),hasEvidence:records.length>0,sourceIds:uniq(records.flatMap(r=>r.sourceIds||[]))};
  }

  const decodeCache=new Map();
  function decode(mask) {
    if(!decodeCache.has(mask)) decodeCache.set(mask,data.categories.filter((c,i)=>Math.floor(mask/2**i)%2===1).map(c=>c.id));
    return decodeCache.get(mask);
  }
  data.getSummary=function(verbId,profile,nodeId) {
    const v=verbs.get(verbId),p=profileIndex.get(profile),n=nodeIndex.get(nodeId);
    if(!v||p===undefined||n===undefined) return {categoryIds:[],complete:false,available:false,hasEvidence:false};
    const mask=v.matrix?.[p]?.[n];
    if(mask===undefined) return summarizeAssessment(realize(verbId,profile)?.[nodeId]);
    return {categoryIds:decode(mask),complete:true,available:Math.floor((v.available?.[p]||0)/2**n)%2===1,hasEvidence:true,sourceIds:v.sources||['conjugate-esp']};
  };
  data.getAssessment=function(verbId,profile,nodeId){return realize(verbId,profile)?.[nodeId]||{status:'pending',records:[],reviewedGroups:[]};};
  data.runtimeInfo=()=>({realizationCount,cachedVerbProfiles:cache.size});
  data.clearRuntimeCache=()=>cache.clear();
  return {realize,summarizeAssessment,categoryBits,categoryGroup,templatesFor};
}
module.exports={attachRuntime,SIMPLE,COMPOUND,REGIONS,RESTRICTIONS};

}
};
const cache={};function require(id){if(cache[id])return cache[id].exports;if(!modules[id])throw new Error("Unbundled module "+id);const m=cache[id]={exports:{}};modules[id](m,m.exports,require);return m.exports;}
require("runtime-core").attachRuntime(globalThis.ATLAS_DATA,require("factory").ModelFactory,require("classify"));
})();
