pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build') {
            steps {
                sh 'docker build -t jenkins-cicd-demo:${BUILD_NUMBER} .'
            }
        }

        stage('Test') {
            steps {
                sh '''
                    set -e
                    docker build -f Dockerfile.test -t jenkins-cicd-demo-test:${BUILD_NUMBER} .
                    docker run --rm jenkins-cicd-demo-test:${BUILD_NUMBER}
                '''
            }
        }

        stage('Deploy') {
            steps {
                sh '''
                    set -e
                    IMAGE="jenkins-cicd-demo:${BUILD_NUMBER}"

                    if docker exec minikube docker version >/dev/null 2>&1; then
                        docker save "${IMAGE}" | docker exec -i minikube docker load
                    else
                        docker save "${IMAGE}" | docker exec -i minikube ctr -n k8s.io images import -
                    fi

                    sed "s|IMAGE_PLACEHOLDER|${IMAGE}|g" kubernetes/deployment.yml | kubectl apply -f -
                    kubectl apply -f kubernetes/service.yml
                    kubectl rollout status deployment/jenkins-demo-app -n devops-egitim --timeout=300s
                '''
            }
        }
    }
}