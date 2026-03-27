$(function() {
  // Play that funky music
  const audio = new Audio('Digital_Evasion.mp3');
  // make it loop
  audio.loop = true
  audio.play();
  // Append the player and robot characters to the map
  let player = '<div id="player"></div>';
  let riddleMaster = '<div id="riddleMaster"></div>';
  let robot = '<div id="robot"></div>';
  let isRiddleActive = false; // Flag to track if a riddle is currently active
  let gameOverBool = false;
  let playerHitsRobot = false
  let flag = false;
  let backgroundNight = "images/backgroundNight.png";
  let backgroundDay = "images/background.png";
  $("#map").append(player);
  $("#map").append(riddleMaster);
  $("#map").append(robot);

  // Append the storyline to the game
  $("#narrative").append("This game is under construction. I've put it online to see how interested the public is in this type of game.");


  // Rotate the robot
  function rotateRobot() {
    let angle = 0;
    setInterval(function() {
      angle += 1;
      $("#robot").css('transform', 'rotate(' + angle + 'deg)');
    }, 10);
  }
  rotateRobot();

  function getRandomPosition() {
    // Generate a random position within the map boundaries
    let leftRand = Math.floor(Math.random() * ($("#map").width()));
    let topRand = Math.floor(Math.random() * ($("#map").height()));
    return { left: leftRand, top: topRand };
  }

  function moveRobotRandomly() {
    // Get a random position
    let newPosition = getRandomPosition();
    // Calculate the distance to move
    let distanceX = newPosition.left - $("#robot").position().left;
    let distanceY = newPosition.top - $("#robot").position().top;
    console.log("X: " + distanceX);
    console.log("Y: " + distanceY);
    // Calculate the duration based on the distance to move
    let duration = parseInt(Math.sqrt(Math.pow(distanceX, 2) + Math.pow(distanceY, 2)) * 10);
    // Move the robot to the new position
    $("#robot").animate({ left: newPosition.left, top: newPosition.top }, duration, "swing", function() {
      if(playerHitsRobot == false) {
        // Animation complete, move the robot again
        moveRobotRandomly();
      }
    });
  }

  // Call the moveRobotRandomly function to start the robot's movement
  moveRobotRandomly();  
  // Move the player based on the arrow key pressed
  function playerMoves(speed) {
    $(document).keydown(function(e) {
      let position = $("#player").position();
      let player = $("#player");
      let fireBall2Top = position.top / 2;
      let fireBall2Left = position.left + 200;
      switch (e.keyCode) {
        case 32: // Space
          if(playerHitsRobot == false) {
            $("#map").append('<div id="fireBall2"></div>');
            $("#" + "fireBall2").css('left', position.left);
            $("#" + "fireBall2").css('top', position.top);
            $("#" + "fireBall2").animate(
              { left: fireBall2Left + "px", top: fireBall2Top + "px" },
              {
                duration: 1000,
                progress: function () {
                  // Call the collision detection function during the animation
                    checkFireBallRobotCollision();
                },
                complete: function () {
                    
                },
              }
            );
          }
          break;
        case 37: // Left
          if (position.left > 0) {
            player.css('left', position.left - speed + 'px');
          }
          player.css('transform', 'rotate(270deg)');
          player.css('background-image', 'url(images/playerflying.png)'); // Change the player image
          break;
              
        case 38: // Up
          if (position.top > 0) {
            player.css('top', position.top - speed + 'px');
          }
          player.css('transform', 'rotate(0deg)');
          player.css('background-image', 'url(images/player.png)'); // Revert to the original player image
          break;
              
        case 39: // Right
          if (position.left < 750) {
            player.css('left', position.left + speed + 'px');
          }
          player.css('transform', 'rotate(90deg)');
          player.css('background-image', 'url(images/playerflying.png)'); // Change the player image
          break;
              
        case 40: // Down
          if (position.top < 250) {
            player.css('top', position.top + speed + 'px');
          }
          player.css('transform', 'rotate(180deg)');
          player.css('background-image', 'url(images/player.png)'); // Revert to the original player image
          break;
      }
    });
  }
    playerMoves(25);

  function gameOver(won = false) {
    // Remove the player, robot, and riddleMaster characters
    $("#robot, #riddleMaster, #fireBall, #answerInput, #submitAnswer, #correct-answer, #incorrect-answer").hide();
  
    // Add the "Game Over" message to the center of the map element
    let gameOverMessage = $('<div id="gameOverMessage">Game Over</div>');
    let mapWidth = $("#map").width();
    let mapHeight = $("#map").height();
    let messageWidth = gameOverMessage.width();
    let messageHeight = gameOverMessage.height();
    let messageLeft = (mapWidth - messageWidth) / 2;
    let messageTop = (mapHeight - messageHeight) / 2;
    gameOverMessage.css({
      left: messageLeft + "px",
      top: messageTop + "px"
    });
    // Make the player point upwards
    $('#player').css('transform', 'rotate(0deg)');
    // Place the player on the ground below
    $('#player').animate({top: '250px' });
   

  
    // Unbind the keydown event to pause player movement
    $(document).off("keydown");
    if(won == false){
    // Add the gameover message to the map
    $("#map").append(gameOverMessage);
     // Turn the player into a rip
     $('#player').css('background-image', 'url(images/rip.png)'); // Revert to the original player image
    }
    gameOverBool = true;
  }
  function checkFireBallRobotCollision(){
    // All of the variables for fireBall2 and robot
    let fireBall2Pos = $("#fireBall2").position();
    let robotPos = $("#robot").position();
    let fireBall2Width = $("#fireBall2").width();
    let fireBall2Height = $("#fireBall2").height();
    let robotWidth = $("#robot").width();
    let robotHeight = $("#robot").height();

    if (
      // Collision between fireBall2 and robot
      (
        fireBall2Pos.left < robotPos.left + robotWidth &&
        fireBall2Pos.left + fireBall2Width > robotPos.left &&
        fireBall2Pos.top < robotPos.top + robotHeight &&
        fireBall2Pos.top + fireBall2Height > robotPos.top
      )
    ) {
      // Stop the animation when complete is called
      $("#fireBall2").stop();
      // Collision occurred between fireBall2 and robot
      // Destroy the robot here
      destroyRobot();
      // Remove the fireBall2
      $("#fireBall2").remove();
      // Set the boolean to true
      playerHitsRobot = true;
    }
  }
  
// Function to destroy the robot
function destroyRobot() {
  // Perform actions to destroy the robot
  $("#robot").remove();
}
// Fire weapons from robots to the player
function fireWeaponToPlayer(robotId, fireBallId) {
  let robotPos = $("#" + robotId).position();
  let playerPos = $("#player").position();
  let fireBall = '<div class="fireBall" id="' + fireBallId + '"></div>';
  $("#map").append(fireBall);
  $("#" + fireBallId).css('left', robotPos.left);
  $("#" + fireBallId).css('top', robotPos.top + 25);

  let fireBallTop = playerPos.top + 25;
  let fireBallLeft = playerPos.left;

  $("#" + fireBallId).animate({'left': fireBallLeft + 'px', 'top': fireBallTop + 'px'}, 1000, function() {
      // Call the collision detection function during animation
    checkPlayerFireballCollision()
    $("#" + fireBallId).remove();
  });


  setTimeout(function() {
    if(gameOverBool == false && playerHitsRobot == false) {
      fireWeaponToPlayer(robotId, fireBallId);
    }
  }, 3000);
}
  if(gameOverBool == false && playerHitsRobot == false) {
    fireWeaponToPlayer("robot", "fireBall");
  }
// Collision detection between player and fireball
function checkPlayerFireballCollision() {
  let playerPos = $("#player").position();
  let fireBallPos = $("#fireBall").position();

  let playerWidth = $("#player").width();
  let playerHeight = $("#player").height();
  let fireBallWidth = $("#fireBall").width();
  let fireBallHeight = $("#fireBall").height();
  console.log("fireBallPos: " + fireBallPos);
  console.log("playerPos: " + playerPos);
  if (
    fireBallPos.left < playerPos.left + playerWidth &&
    fireBallPos.left + fireBallWidth > playerPos.left &&
    fireBallPos.top < playerPos.top + playerHeight &&
    fireBallPos.top + fireBallHeight > playerPos.top
  ) {
    // Collision occurred between player and fireball
    // Handle the collision here, such as game over or damage to the player
    handleCollision();
  }
}
  // Function to handle the collision
  function handleCollision() {
    // Perform actions when the player collides with the fireball
    // For example, stop the game or decrease player health
    if(gameOverBool == false) {
      gameOver();
    } // Stop the game
    // ... Additional actions
  }
  
 

    // Collision detection for player and deadlyRobot
  function checkPlayerDeadlyRobotCollision() {
    let playerPos = $("#player").position();
    let deadlyRobotPos = $("#robot").position();

    let playerWidth = $("#player").width();
    let playerHeight = $("#player").height();
    let deadlyRobotWidth = $("#robot").width();
    let deadlyRobotHeight = $("#robot").height();

    if (
      playerPos.left < deadlyRobotPos.left + deadlyRobotWidth &&
      playerPos.left + playerWidth > deadlyRobotPos.left &&
      playerPos.top < deadlyRobotPos.top + deadlyRobotHeight &&
      playerPos.top + playerHeight > deadlyRobotPos.top
    ) {
      // Collision detected between player and deadlyRobot
      // Perform desired actions, such as game over or damage to the player
      $('#player').css('background-image', 'url(images/rip.png)'); // Revert to the original player image
      if(gameOverBool == false) {
        gameOver();
      }
      console.log("Player collided with deadlyRobot!");
      // Add your logic here
    }
  }

  function flipFlop() {
    if (flag) {
      flag = false;
      return backgroundDay;
    } else {
      flag = true;
      return backgroundNight;
    }
  }

  // Collision detection for player and riddleMaster
  function checkPlayerRiddleMasterCollision() {
    let playerPos = $("#player").position();
    let riddleMasterPos = $("#riddleMaster").position();

    let playerWidth = $("#player").width();
    let playerHeight = $("#player").height();
    let riddleMasterWidth = $("#riddleMaster").width();
    let riddleMasterHeight = $("#riddleMaster").height();
    let correctAnswerCount = 0;
    let totalRiddles = 9;
    if (
      playerPos.left < riddleMasterPos.left + riddleMasterWidth &&
      playerPos.left + playerWidth > riddleMasterPos.left &&
      playerPos.top < riddleMasterPos.top + riddleMasterHeight &&
      playerPos.top + playerHeight > riddleMasterPos.top
    ) {
        // Collision detected between player and riddleMaster
        // Perform desired actions, such as triggering a riddle or dialogue
        // Array of riddles
        let riddles = [
          "I speak without a mouth and hear without ears. I have no body, but I come alive with wind. What am I?",
          "The more you take, the more you leave behind. What am I?",
          "What has keys but can't open locks?",
          "I have cities, but no houses. I have mountains, but no trees. I have water, but no fish. What am I?",
          "I am taken from a mine, and shut up in a wooden case, from which I am never released, and yet I am used by almost every person. What am I?",
          "I have keys but no locks. I have space but no room. You can enter, but can't go outside. What am I?",
          "What comes once in a minute, twice in a moment, but never in a thousand years?",
          "I can fly without wings. I can cry without eyes. Wherever I go, darkness follows me. What am I?",
          "The more you have of it, the less you see. What is it?",
          "I am not alive, but I can grow. I don't have lungs, but I need air. I don't have a mouth, but water kills me. What am I?"
        ];

        // Array of corresponding answers
        let answers = [
          "An echo",
          "Footsteps",
          "A piano",
          "A map",
          "Pencil lead",
          "A keyboard",
          "The letter m",
          "A shadow",
          "Darkness",
          "Fire"
        ];

        // Generate a random index
        let randomIndex = Math.floor(Math.random() * riddles.length);

        // Ask the player the riddle
        let riddle = riddles[randomIndex];
        let answer = answers[randomIndex];

        // Add your logic here
        // Generate a random index
        // Create the riddle element and append it to the game
        let riddleElement = $('<div class="riddle">');
        
        if (!isRiddleActive) {
          // Collision detected between player and riddleMaster, and no riddle is currently active
          // Perform desired actions, such as triggering a riddle or dialogue

        riddleElement.text(riddle);

        // Create the input box for the player's answer
        let answerInput = $('<input type="text" id="answerInput">');
        let submitButton = $('<button id="submitAnswer">Submit</button>');
        let correctAnswer = $('<p id="correct-answer">You answered correctly</p>');
        let incorrectAnswer = $('<p id="incorrect-answer">You answered incorrectly</p>');
        let won = $('<p id="win">Congratulations you won!</p>');

        // Append the riddle and input box to the game
        $("body").append(riddleElement);
        $("body").append(answerInput);
        $("body").append(submitButton);

        // Handle the player's answer submission
        submitButton.on("click", function() {
          let playerAnswer = answerInput.val();

          if (playerAnswer.toLowerCase() == answer.toLowerCase()) {
            // Increment the correct answer count
            correctAnswerCount++;
            // Player answered the riddle correctly
            console.log("Player answered correctly!");
            $("body").append(correctAnswer);
            // Add your code to change the background here
            $("#map").css("background-image", "url(" + flipFlop() + ")");
            // Set playerHitsRobot equal to false
            playerHitsRobot = false;
            // Append the robot once again
            $("#map").append(robot);
            // Call the moveRobotRandomly function to start the robot's movement
            moveRobotRandomly();  
            // Start firing the weapon at the player again
            fireWeaponToPlayer("robot", "fireBall");
          } else {
            // Player answered the riddle incorrectly
            console.log("Player answered incorrectly!");
            // Add your code for handling incorrect answers here
            $("body").append(incorrectAnswer);
            if(gameOverBool == false) {
              gameOver();
            }
          }

                      

            if (correctAnswerCount === totalRiddles) {
              // Player answered all riddles correctly - game over, player wins
              $("#map").append(won);
              // Add your code to handle the game-over condition and display the win screen
              gameOver(true);
              
            }

            // Remove the riddle and input elements
            riddleElement.remove();
            answerInput.remove();
            submitButton.remove();

            // Set the riddle active flag to false, allowing another riddle to be triggered
            isRiddleActive = false;
        });
        // Set the riddle active flag to true, preventing another riddle from being triggered until this one is answered
        isRiddleActive = true;
        }
      }
    }
  // Call the collision detection functions within your game loop or appropriate event handlers
  // Example usage:
  setInterval(function() {
    if(gameOverBool == false && playerHitsRobot == false) {
      checkPlayerDeadlyRobotCollision();
    }
      checkPlayerRiddleMasterCollision();
  }, 100); // Adjust the interval as needed based on your game's frame rate
});