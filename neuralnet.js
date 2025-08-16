class NeuralNetwork {
    
    constructor( neuronCounts ) {

        this.layers = [];
        for( let i = 0; i < neuronCounts.length - 1; i++ ) {
            this.layers.push( new Layer(
                neuronCounts[i], neuronCounts[i+1]
            ) );
        }

    }

    static feedForward( givenInputs, network ) {

        let outputs = Layer.feedForward(
            givenInputs, network.layers[0]
        );

        for( let i = 1; i < network.layers.length; i++ ) {
            outputs = Layer.feedForward(
                outputs, network.layers[i]
            );
        }

        return outputs;

    }

}

class Layer {

    constructor( inputCount, outputCount ) {

        this.inputs = new Array( inputCount );
        this.outputs = new Array( outputCount );
        this.biases = new Array( outputCount );

        this.weights = [];
        for( let i = 0; i < inputCount; i++ ) {
            this.weights[i] = new Array( outputCount );
        }

        Layer.#randomize( this );

    }

    static #randomize( layer ) {

        for( let i = 0; i < layer.inputs.length; i++ ) {
            for( let j = 0; j < layer.outputs.length; j++ ) {
                layer.weights[i][j] = Math.random()*2 - 1;
            }
        }

        for( let i = 0; i < layer.biases.length; i++ ) {
            layer.biases[i] = Math.random()*2 - 1;
        }

    } 

    static feedForward(givenInputs, layer) {

        for (let i = 0; i < layer.inputs.length; i++) {
            layer.inputs[i] = givenInputs[i];
        }


        for (let j = 0; j < layer.outputs.length; j++) {
            let sum = 0;
            for (let i = 0; i < layer.inputs.length; i++) {
                sum += layer.inputs[i] * layer.weights[i][j];
            }

            layer.outputs[j] = (sum + layer.biases[j] > 0) ? 1 : 0;
        }

        return layer.outputs;
    }

}