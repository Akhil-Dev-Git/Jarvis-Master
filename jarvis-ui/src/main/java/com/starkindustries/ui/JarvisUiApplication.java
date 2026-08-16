package com.starkindustries.ui;

import javafx.application.Application;
import javafx.scene.Scene;
import javafx.scene.layout.StackPane;
import javafx.scene.paint.Color;
import javafx.scene.shape.Circle;
import javafx.stage.Stage;

public class JarvisUiApplication extends Application {
    
    @Override
    public void start(Stage primaryStage) {
        StackPane root = new StackPane();
        root.setStyle("-fx-background-color: #0a0a0a;");

        // Simple placeholder for the Arc Reactor
        Circle core = new Circle(100, Color.RED);
        core.setStroke(Color.DARKRED);
        core.setStrokeWidth(5);
        
        root.getChildren().add(core);

        Scene scene = new Scene(root, 1024, 768);
        
        primaryStage.setTitle("J.A.R.V.I.S. Core Systems");
        primaryStage.setScene(scene);
        primaryStage.show();
    }

    public static void main(String[] args) {
        launch(args);
    }
}
